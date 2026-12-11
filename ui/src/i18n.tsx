import enUS from 'antd/locale/en_US';
import zhTW from 'antd/locale/zh_TW';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { zhTWGenerated } from '@/zhTW.generated';

export type Language = 'en' | 'zh-TW';

const translations = {
	'zh-TW': {
		Home: '首頁',
		Gateway: '閘道',
		Models: '模型',
		Providers: '供應商',
		Policies: '原則',
		Guardrails: '防護欄',
		'Virtual API Keys': '虛擬 API 金鑰',
		Costs: '成本',
		Analytics: '分析',
		Logs: '記錄',
		'Client Setup': '用戶端設定',
		'Chat Playground': '聊天測試區',
		Servers: '伺服器',
		'Tool Playground': '工具測試區',
		'Get started': '開始使用',
		Listeners: '監聽器',
		Routes: '路由',
		Gateways: '閘道',
		Tools: '工具',
		'CEL Playground': 'CEL 測試區',
		'Raw Configuration': '原始設定',
		Settings: '設定',
		Documentation: '文件',
		Feedback: '意見回饋',
		'Configuration reload failed': '設定重新載入失敗',
		'The last configuration reload was rejected, so the gateway is still running the previous configuration. Fix the configuration and save it to retry.':
			'上一次設定重新載入被拒絕，閘道目前仍使用先前設定。請修正設定並儲存後重試。',
		'Read-only mode': '唯讀模式',
		'The UI is configured as read-only. Editing is disabled.': '此介面目前設為唯讀，無法編輯設定。',
		'Color theme': '色系佈景',
		'Choose color theme': '選擇色系佈景',
		'Toggle theme': '切換深淺色',
		'Switch to Traditional Chinese': '切換為繁體中文',
		'Switch to English': '切換為英文',
		'Account: {label}': '帳號：{label}',
		'Signed in': '已登入',
		'Your account': '你的帳號',
		'Signed in as': '登入身分',
		'Sign out': '登出',
		'Sign in': '登入',
		'Sign in · VisionHub': '登入 · VisionHub',
		'Sign in with SSO': '使用 SSO 登入',
		'Sign in with your organization’s identity provider to continue.':
			'使用組織的身分識別提供者登入以繼續。',
		'Gateway Overview': '閘道總覽',
		'Loading gateway configuration': '正在載入閘道設定',
		'Welcome to VisionHub': '歡迎使用 VisionHub',
		Continue: '繼續',
		'Skip setup': '略過設定',
		'Choose what this gateway will serve. Anything skipped can be enabled later.':
			'選擇此閘道要提供的服務，略過的項目之後仍可啟用。',
		'Configuration API unavailable': '設定 API 無法使用',
		'Save failed': '儲存失敗',
		'Models, providers, and API keys.': '模型、供應商與 API 金鑰。',
		'MCP servers and tools.': 'MCP 伺服器與工具。',
		'HTTP and TCP routes and backends.': 'HTTP 與 TCP 路由及後端。',
		'UI is exposed without authentication': 'UI 未受驗證保護',
		'Configure UI policies': '設定 UI 原則',
		'Unauthenticated users can access the UI; consider adding authentication or authorization policies to secure the UI.':
			'未驗證的使用者目前可存取 UI；建議加入驗證或授權原則以保護介面。',
		'Add a model before LLM traffic can be served.': '需先新增模型，才能提供 LLM 流量。',
		'Set up models': '設定模型',
		'Add an MCP target before tools are available.': '需先新增 MCP 目標，工具才可使用。',
		'Set up servers': '設定伺服器',
		'Add a listener before HTTP or TCP traffic can be served.':
			'需先新增監聽器，才能提供 HTTP 或 TCP 流量。',
		'Add a gateway before HTTP traffic can be served.': '需先新增閘道，才能提供 HTTP 流量。',
		'Set up listeners': '設定監聽器',
		'Set up gateways': '設定閘道',
		'Enable LLM': '啟用 LLM',
		'Enable MCP': '啟用 MCP',
		'Enable Traffic': '啟用流量管理',
		'UI access policies': 'UI 存取原則',
		'Expose the UI on a traffic gateway and configure policies that protect the UI.':
			'在流量閘道公開 UI，並設定保護介面的原則。',
		Observability: '可觀測性',
		'Public gateway': '公開閘道',
		None: '無',
		'Read-only view of UI policies, including database-backed resources in hybrid mode.':
			'唯讀檢視 UI 原則，包含混合模式下由資料庫管理的資源。',
		'LLM Providers': 'LLM 供應商',
		'Define reusable provider credentials and connection settings for models.':
			'為模型設定可重複使用的供應商憑證與連線設定。',
		'Configuration saved': '設定已儲存',
		'Loading providers': '正在載入供應商',
		'Providers are hidden': '供應商已隱藏',
		'Your access does not include viewing providers.': '你的存取權限不包含檢視供應商。',
		'No shared providers configured': '尚未設定共用供應商',
		Name: '名稱',
		Source: '來源',
		Provider: '供應商',
		'Upstream model': '上游模型',
		'Used by': '使用者',
		'Add model using provider': '使用此供應商新增模型',
		'Edit provider': '編輯供應商',
		'Delete provider': '刪除供應商',
		'Delete provider?': '要刪除此供應商嗎？',
		'Provider name': '供應商名稱',
		'LLM Costs': 'LLM 成本',
		'Manage model cost catalogs used for analytics and request cost attribution.':
			'管理用於分析與要求成本歸屬的模型成本目錄。',
		'Loading cost configuration': '正在載入成本設定',
		'Database catalog is hidden': '資料庫目錄已隱藏',
		'Cost refresh failed': '成本更新失敗',
		'Catalog sources': '目錄來源',
		Storage: '儲存位置',
		Type: '類型',
		'Using the embedded cost catalog': '正在使用內建成本目錄',
		'Custom costs': '自訂成本',
		'Invalid custom costs': '自訂成本無效',
		'Remove custom cost': '移除自訂成本',
		'Base catalog': '基本目錄',
		'Custom overrides': '自訂覆寫',
		'MCP Servers': 'MCP 伺服器',
		'Configure MCP targets served by the gateway.': '設定由閘道提供服務的 MCP 目標。',
		'Loading MCP servers': '正在載入 MCP 伺服器',
		'Your access does not include viewing MCP servers.': '你的存取權限不包含檢視 MCP 伺服器。',
		'No MCP servers configured': '尚未設定 MCP 伺服器',
		'Add a target so the gateway can expose MCP traffic.': '新增目標，讓閘道能提供 MCP 流量。',
		'Loading MCP settings': '正在載入 MCP 設定',
		Arguments: '引數',
		'Environment YAML': '環境變數 YAML',
		URL: 'URL',
		'Schema source': '結構描述來源',
		File: '檔案',
		Inline: '內嵌',
		Schema: '結構描述',
		'Invalid server': '伺服器無效',
		'MCP Playground': 'MCP 測試區',
		'List and call tools through the MCP gateway.': '透過 MCP 閘道列出並呼叫工具。',
		'Browser access is not allowed': '不允許瀏覽器存取',
		'MCP servers are hidden': 'MCP 伺服器已隱藏',
		'No MCP servers': '沒有 MCP 伺服器',
		'MCP request failed': 'MCP 要求失敗',
		Session: '工作階段',
		Endpoint: '端點',
		'Authorization header': '授權標頭',
		'Bearer token': 'Bearer 權杖',
		'Optional token': '選填權杖',
		Tool: '工具',
		'Input schema': '輸入結構描述',
		'Arguments JSON': '引數 JSON',
		Result: '結果',
		'No response yet': '尚無回應',
		'Initialize or send a tool request to inspect MCP behavior.':
			'初始化或傳送工具要求，以檢視 MCP 行為。',
		'This tool does not declare arguments.': '此工具未宣告引數。',
		Error: '錯誤',
		'Structured content': '結構化內容',
		'Raw JSON': '原始 JSON',
		Resource: '資源',
		'LLM Policies': 'LLM 原則',
		'MCP Policies': 'MCP 原則',
		Access: '存取',
		Safety: '安全防護',
		'Traffic Shaping': '流量整形',
		Mutation: '修改',
		'Configure top-level behavior that applies before model-specific routing.':
			'設定套用於模型路由之前的頂層行為。',
		'Applies to': '套用至',
		'All endpoints': '所有端點',
		Other: '其他',
		'Loading policies': '正在載入原則',
		'Policies are hidden': '原則已隱藏',
		'Current top-level policy YAML': '目前的頂層原則 YAML',
		'Inspect recent LLM calls and request/response payloads.':
			'檢視近期 LLM 呼叫及要求／回應內容。',
		'Loading LLM configuration': '正在載入 LLM 設定',
		'Logs API error': '記錄 API 錯誤',
		'HTTP status': 'HTTP 狀態',
		'Any status': '任何狀態',
		'Loading log payload': '正在載入記錄內容',
		'Log settings': '記錄設定',
		'Include prompts and completions in logs': '在記錄中包含提示與完成內容',
		'Request log identity': '要求記錄識別資訊',
		'Cache read': '快取讀取',
		'Reported total': '回報總計',
		Generated: '已產生',
		Reasoning: '推理',
		Tokens: '權杖',
		Cost: '成本',
		Total: '總計',
		'Read-only top-level policies from the active gateway dump.':
			'唯讀檢視目前閘道匯出內容中的頂層原則。',
		'Loading runtime policies': '正在載入執行階段原則',
		'Config dump unavailable': '無法取得設定匯出內容',
		'Readonly policies unavailable': '無法取得唯讀原則',
		'No top-level policies': '沒有頂層原則',
		Target: '目標',
		Inheritance: '繼承',
		'Policy YAML': '原則 YAML',
		'Readonly mode': '唯讀模式',
		'Runtime traffic': '執行階段流量',
		'Active runtime resources from the gateway dump.': '閘道匯出內容中的作用中執行階段資源。',
		'Loading runtime traffic configuration': '正在載入執行階段流量設定',
		'No runtime traffic configuration': '沒有執行階段流量設定',
		'Loading traffic listeners': '正在載入流量監聽器',
		'No runtime listeners': '沒有執行階段監聽器',
		Hostname: '主機名稱',
		Protocol: '通訊協定',
		Backends: '後端',
		'Listener YAML': '監聽器 YAML',
		Listener: '監聽器',
		Match: '比對',
		'Route YAML': '路由 YAML',
		'Backend YAML': '後端 YAML',
		'Credential location': '憑證位置',
		'Location type': '位置類型',
		Header: '標頭',
		'Query parameter': '查詢參數',
		Cookie: 'Cookie',
		'CEL expression': 'CEL 運算式',
		'Header name': '標頭名稱',
		'Header prefix': '標頭前綴',
		'Query parameter name': '查詢參數名稱',
		'Cookie name': 'Cookie 名稱',
		'Log fields': '記錄欄位',
		'Stdout preset': '標準輸出預設格式',
		Default: '預設',
		'Human-oriented fields.': '適合閱讀的欄位。',
		Filter: '篩選條件',
		'Add fields': '新增欄位',
		'Remove fields': '移除欄位',
		'OTLP export': 'OTLP 匯出',
		'Send access logs to an OpenTelemetry collector.': '將存取記錄傳送至 OpenTelemetry 收集器。',
		'Export logs over OTLP': '透過 OTLP 匯出記錄',
		'Collector host': '收集器主機',
		Path: '路徑',
		'OTLP filter': 'OTLP 篩選條件',
		Database: '資料庫',
		'LLM detail': 'LLM 詳細程度',
		Metadata: '中繼資料',
		Full: '完整',
		'Database fields': '資料庫欄位',
		Allow: '允許',
		'Permit matching requests.': '允許符合條件的要求。',
		Deny: '拒絕',
		'Reject matching requests.': '拒絕符合條件的要求。',
		Require: '必須符合',
		'Require this expression to be true.': '此運算式必須為 true。',
		'No authorization rules': '沒有授權規則',
		'Add a CEL expression to start authorizing requests.': '新增 CEL 運算式以開始授權要求。',
		'Invalid authorization policy': '授權原則無效',
		Strict: '嚴格',
		'Reject requests that do not carry a valid token.': '拒絕未攜帶有效權杖的要求。',
		'Validate a token when one is present.': '若有權杖則進行驗證。',
		Permissive: '寬鬆',
		'Remote URL': '遠端 URL',
		'Fetch signing keys from the issuer JWKS endpoint.': '從簽發者的 JWKS 端點取得簽署金鑰。',
		'Local file': '本機檔案',
		'Inline JSON': '內嵌 JSON',
		Enforcement: '強制執行',
		'Validation mode': '驗證模式',
		'Signing keys': '簽署金鑰',
		'JWKS source': 'JWKS 來源',
		'JWKS file': 'JWKS 檔案',
		'JWKS URL': 'JWKS URL',
		'Inline JWKS': '內嵌 JWKS',
		'Token validation': '權杖驗證',
		Issuer: '簽發者',
		Audiences: '受眾',
		'No audience restriction configured.': '未設定受眾限制。',
		'Required claims': '必要宣告',
		'Authorization behavior': '授權行為',
		'Failure mode': '失敗模式',
		'Deny with status': '拒絕並回傳狀態碼',
		'Deny status': '拒絕狀態碼',
		'Include request headers': '包含要求標頭',
		'Include request body': '包含要求本文',
		'Max request bytes': '要求本文大小上限',
		'Body options': '本文選項',
		'Allow partial message': '允許部分訊息',
		'Pack as bytes': '以位元組封裝',
		'gRPC details': 'gRPC 詳細資料',
		Context: '內容',
		'HTTP details': 'HTTP 詳細資料',
		'Path expression': '路徑運算式',
		'Redirect expression': '重新導向運算式',
		'Include response headers': '包含回應標頭',
		'Add request headers': '新增要求標頭',
		'Full duplex streamed': '全雙工串流',
		Buffered: '緩衝',
		'Buffered partial': '部分緩衝',
		Send: '傳送',
		Skip: '略過',
		'Processing behavior': '處理行為',
		'Fail closed': '失敗時關閉',
		'Fail open': '失敗時開放',
		'Request body': '要求本文',
		'Response body': '回應本文',
		'Request headers': '要求標頭',
		'Response headers': '回應標頭',
		'Request trailers': '要求尾端標頭',
		'Response trailers': '回應尾端標頭',
		'Allow mode override': '允許覆寫模式',
		Attributes: '屬性',
		'Request attributes': '要求屬性',
		'Response attributes': '回應屬性',
		'Metadata context YAML': '中繼資料內容 YAML',
		'Request transformations': '要求轉換',
		'Response transformations': '回應轉換',
		'Add headers': '新增標頭',
		'Set headers': '設定標頭',
		'Remove headers': '移除標頭',
		'Body expression': '本文運算式',
		Required: '必填',
		'No options': '沒有選項',
		'No matches': '沒有相符項目',
		'Invalid YAML': 'YAML 無效',
		Raw: '原始內容',
		Close: '關閉',
		'Invalid configuration': '設定無效',
		'Raw mode is unavailable': '原始模式無法使用',
		'Discard unsaved changes?': '要捨棄尚未儲存的變更嗎？',
		'Discard changes': '捨棄變更',
		Cancel: '取消',
		Confirm: '確認',
		'No matches. Custom values are allowed.': '沒有相符項目。可使用自訂值。',
		Select: '選取',
		'No matching values.': '沒有相符的值。',
		'No values found.': '找不到任何值。',
		Help: '說明',
		'Model name': '模型名稱',
		'Evaluate policy expressions against a sample or custom request.':
			'使用範例或自訂要求評估原則運算式。',
		'CEL error': 'CEL 錯誤',
		Expression: '運算式',
		'Request context YAML': '要求內容 YAML',
		'YAML value returned by CEL evaluation.': 'CEL 評估傳回的 YAML 值。',
		Advanced: '進階',
		'Back to home': '返回首頁',
		Save: '儲存',
		'Save changes': '儲存變更',
		Delete: '刪除',
		Edit: '編輯',
		Add: '新增',
		Remove: '移除',
		Refresh: '重新整理',
		Retry: '重試',
		Search: '搜尋',
		Clear: '清除',
		Apply: '套用',
		Reset: '重設',
		'View details': '檢視詳細資料',
		Enabled: '已啟用',
		Disabled: '已停用',
		Loading: '正在載入',
		Description: '描述',
		Status: '狀態',
		Actions: '操作',
		'No data': '沒有資料'
	}
} as const;

type TranslationKey = keyof (typeof translations)['zh-TW'];

function translateDynamic(text: string): string {
	const noun = (value: string) => zhTWGenerated[value] ?? value;
	const rules: Array<[RegExp, (match: RegExpMatchArray) => string]> = [
		[/^Add (.+)$/, match => `新增${noun(match[1])}`],
		[/^Edit (.+)$/, match => `編輯${noun(match[1])}`],
		[/^Delete (.+?)(\?)?$/, match => `要刪除${noun(match[1])}${match[2] ? '嗎？' : ''}`],
		[/^Remove (.+)$/, match => `移除${noun(match[1])}`],
		[/^View (.+)$/, match => `檢視${noun(match[1])}`],
		[/^Configure (.+)$/, match => `設定${noun(match[1])}`],
		[/^Copy (.+)$/, match => `複製${noun(match[1])}`],
		[/^Loading (.+)$/, match => `正在載入${noun(match[1])}`],
		[/^No (.+) configured$/, match => `尚未設定${noun(match[1])}`],
		[/^No (.+)$/, match => `沒有${noun(match[1])}`],
		[/^(.+) (?:is|are) hidden$/, match => `${noun(match[1])}已隱藏`],
		[/^(.+) saved$/, match => `${noun(match[1])}已儲存`],
		[/^(.+) failed$/, match => `${noun(match[1])}失敗`],
		[/^(\d+) warning$/, match => `${match[1]} 個警告`],
		[/^(\d+) warnings$/, match => `${match[1]} 個警告`],
		[/^(\d+) error$/, match => `${match[1]} 個錯誤`],
		[/^(\d+) errors$/, match => `${match[1]} 個錯誤`]
	];
	for (const [pattern, translate] of rules) {
		const match = text.match(pattern);
		if (match) return translate(match);
	}
	return text;
}

type LanguageContextValue = {
	language: Language;
	locale: typeof enUS | typeof zhTW;
	setLanguage: (language: Language) => void;
	t: (text: string, values?: Record<string, string>) => string;
};

const originalText = new WeakMap<Node, string>();
const renderedText = new WeakMap<Node, string>();
const translatedAttributes = ['aria-label', 'placeholder', 'title'] as const;
const originalAttributes = new WeakMap<Element, Map<string, string>>();
const renderedAttributes = new WeakMap<Element, Map<string, string>>();
const excludedElements = new Set(['CODE', 'PRE', 'SCRIPT', 'STYLE', 'TEXTAREA']);

const LanguageContext = createContext<LanguageContextValue>({
	language: 'en',
	locale: enUS,
	setLanguage: () => {},
	t: text => text
});

function initialLanguage(): Language {
	const saved = localStorage.getItem('visionhub-language');
	return saved === 'zh-TW' ? 'zh-TW' : 'en';
}

export function LanguageProvider(props: { children: ReactNode }) {
	const [language, setLanguageState] = useState<Language>(initialLanguage);
	useEffect(() => {
		document.documentElement.lang = language;
		document.title = language === 'zh-TW' ? 'VisionHub' : 'VisionHub';
	}, [language]);

	const value = useMemo<LanguageContextValue>(() => {
		function t(text: string, values?: Record<string, string>) {
			const dictionary = language === 'zh-TW' ? translations['zh-TW'] : undefined;
			let translated = dictionary?.[text as TranslationKey] ?? zhTWGenerated[text] ?? text;
			if (language === 'zh-TW' && translated === text) translated = translateDynamic(text);
			for (const [key, replacement] of Object.entries(values ?? {})) {
				translated = translated.replaceAll(`{${key}}`, replacement);
			}
			return translated;
		}
		function setLanguage(next: Language) {
			localStorage.setItem('visionhub-language', next);
			setLanguageState(next);
		}
		return { language, locale: language === 'zh-TW' ? zhTW : enUS, setLanguage, t };
	}, [language]);

	useEffect(() => {
		let scheduled = false;
		function applyTranslations() {
			const walker = document.createTreeWalker(
				document.body,
				NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
			);
			let node: Node | null = walker.nextNode();
			while (node) {
				if (node.nodeType === Node.TEXT_NODE) {
					const parent = node.parentElement;
					if (
						parent &&
						!excludedElements.has(parent.tagName) &&
						!parent.closest('code,pre,script,style,textarea,.monaco-editor')
					) {
						const current = node.textContent ?? '';
						const previousRendered = renderedText.get(node);
						const source =
							previousRendered !== undefined && current === previousRendered
								? (originalText.get(node) ?? current)
								: current;
						originalText.set(node, source);
						const trimmed = source.trim();
						const translated = language === 'zh-TW' ? value.t(trimmed) : trimmed;
						const rendered = trimmed ? source.replace(trimmed, translated) : source;
						node.textContent = rendered;
						renderedText.set(node, rendered);
					}
				} else if (node instanceof Element) {
					const saved = originalAttributes.get(node) ?? new Map<string, string>();
					const renderedSaved = renderedAttributes.get(node) ?? new Map<string, string>();
					originalAttributes.set(node, saved);
					renderedAttributes.set(node, renderedSaved);
					for (const attribute of translatedAttributes) {
						const current = node.getAttribute(attribute);
						if (current === null) continue;
						const source =
							renderedSaved.get(attribute) === current
								? (saved.get(attribute) ?? current)
								: current;
						saved.set(attribute, source);
						const rendered = language === 'zh-TW' ? value.t(source) : source;
						node.setAttribute(attribute, rendered);
						renderedSaved.set(attribute, rendered);
					}
				}
				node = walker.nextNode();
			}
		}
		function schedule() {
			if (scheduled) return;
			scheduled = true;
			queueMicrotask(() => {
				scheduled = false;
				observer.disconnect();
				applyTranslations();
				observer.observe(document.body, {
					childList: true,
					subtree: true,
					characterData: true,
					attributes: true,
					attributeFilter: [...translatedAttributes]
				});
			});
		}
		const observer = new MutationObserver(schedule);
		observer.observe(document.body, {
			childList: true,
			subtree: true,
			characterData: true,
			attributes: true,
			attributeFilter: [...translatedAttributes]
		});
		applyTranslations();
		return () => observer.disconnect();
	}, [language, value]);

	return <LanguageContext.Provider value={value}>{props.children}</LanguageContext.Provider>;
}

export function useLanguage() {
	return useContext(LanguageContext);
}
