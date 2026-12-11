import json
import os
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


TRITON_URL = os.environ.get("TRITON_URL", "http://triton-local:8000").rstrip("/")
TRITON_MODEL = os.environ.get("TRITON_MODEL", "nemotron_api")
PUBLIC_MODEL = os.environ.get(
	"PUBLIC_MODEL", "nvidia/nemotron-3.5-lightning-30b-a3b"
)


def json_response(handler: BaseHTTPRequestHandler, status: int, value: object) -> None:
	body = json.dumps(value, ensure_ascii=False).encode()
	handler.send_response(status)
	handler.send_header("Content-Type", "application/json")
	handler.send_header("Content-Length", str(len(body)))
	handler.end_headers()
	handler.wfile.write(body)


def triton_infer(request: dict) -> dict:
	inputs = []

	def add_string(name: str, value: object) -> None:
		inputs.append(
			{
				"name": name,
				"shape": [1],
				"datatype": "BYTES",
				"data": [json.dumps(value, ensure_ascii=False)],
			}
		)

	messages = request.get("messages")
	if not isinstance(messages, list) or not messages:
		raise ValueError("messages must be a non-empty array")
	add_string("MESSAGES", messages)

	for request_name, triton_name in (
		("tools", "TOOLS"),
		("tool_choice", "TOOL_CHOICE"),
	):
		if request_name in request:
			add_string(triton_name, request[request_name])

	if "max_tokens" in request:
		inputs.append(
			{
				"name": "MAX_TOKENS",
				"shape": [1],
				"datatype": "INT32",
				"data": [int(request["max_tokens"])],
			}
		)
	if "temperature" in request:
		inputs.append(
			{
				"name": "TEMPERATURE",
				"shape": [1],
				"datatype": "FP32",
				"data": [float(request["temperature"])],
			}
		)

	http_request = urllib.request.Request(
		f"{TRITON_URL}/v2/models/{TRITON_MODEL}/infer",
		data=json.dumps({"inputs": inputs}).encode(),
		headers={"Content-Type": "application/json", "Accept": "application/json"},
		method="POST",
	)
	with urllib.request.urlopen(http_request, timeout=180) as response:
		result = json.load(response)

	outputs = {output["name"]: output["data"][0] for output in result.get("outputs", [])}
	raw_response = outputs.get("RAW_RESPONSE")
	if raw_response is None:
		raise RuntimeError("Triton response did not contain RAW_RESPONSE")
	return json.loads(raw_response)


class Handler(BaseHTTPRequestHandler):
	protocol_version = "HTTP/1.1"

	def log_message(self, format: str, *args: object) -> None:
		print(f"{self.address_string()} - {format % args}", flush=True)

	def do_GET(self) -> None:
		if self.path == "/healthz":
			json_response(self, 200, {"ok": True})
		elif self.path == "/v1/models":
			json_response(
				self,
				200,
				{
					"object": "list",
					"data": [
						{
							"id": PUBLIC_MODEL,
							"object": "model",
							"created": int(time.time()),
							"owned_by": "local-triton",
						}
					],
				},
			)
		else:
			json_response(self, 404, {"error": {"message": "Not found", "type": "not_found"}})

	def do_POST(self) -> None:
		if self.path != "/v1/chat/completions":
			json_response(self, 404, {"error": {"message": "Not found", "type": "not_found"}})
			return

		try:
			length = int(self.headers.get("Content-Length", "0"))
			request = json.loads(self.rfile.read(length))
			response = triton_infer(request)
		except (json.JSONDecodeError, TypeError, ValueError) as error:
			json_response(
				self,
				400,
				{"error": {"message": str(error), "type": "invalid_request_error"}},
			)
			return
		except (urllib.error.URLError, TimeoutError, RuntimeError) as error:
			json_response(
				self,
				502,
				{"error": {"message": str(error), "type": "upstream_error"}},
			)
			return

		if not request.get("stream"):
			json_response(self, 200, response)
			return

		message = response.get("choices", [{}])[0].get("message", {})
		content = message.get("content") or ""
		chunk = {
			"id": response.get("id"),
			"object": "chat.completion.chunk",
			"created": response.get("created", int(time.time())),
			"model": response.get("model", PUBLIC_MODEL),
			"choices": [
				{
					"index": 0,
					"delta": {"role": "assistant", "content": content},
					"finish_reason": response.get("choices", [{}])[0].get(
						"finish_reason"
					),
				}
			],
		}
		body = (
			f"data: {json.dumps(chunk, ensure_ascii=False)}\n\n"
			"data: [DONE]\n\n"
		).encode()
		self.send_response(200)
		self.send_header("Content-Type", "text/event-stream")
		self.send_header("Cache-Control", "no-cache")
		self.send_header("Content-Length", str(len(body)))
		self.end_headers()
		self.wfile.write(body)


if __name__ == "__main__":
	ThreadingHTTPServer(("0.0.0.0", 8080), Handler).serve_forever()
