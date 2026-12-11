import { Button } from 'antd';
import { useEffect } from 'react';

import { apiBase } from '@/api/base';
import visionhubIcon from '@/assets/visionhub-icon.png';
import { useLanguage } from '@/i18n';
import { withBasePath } from '@/uiBase';

export function LoginPage() {
	const { t } = useLanguage();
	const returnTo = withBasePath(
		new URLSearchParams(window.location.search).get('returnTo') || '/ui',
		apiBase
	);
	const query = new URLSearchParams({ returnTo });

	useEffect(() => {
		document.title = t('Sign in · VisionHub');
		document.documentElement.dataset.theme =
			localStorage.getItem('theme') ??
			(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
	}, [t]);

	return (
		<main className="login-page">
			<section className="login-card" aria-labelledby="login-heading">
				<div className="login-brand">
					<span className="brand-identity">
						<img className="brand-icon" src={visionhubIcon} alt="" />
						<span>VisionHub</span>
					</span>
				</div>
				<h1 id="login-heading">{t('Sign in')}</h1>
				<p>{t('Sign in with your organization’s identity provider to continue.')}</p>
				<Button type="primary" size="large" block href={`${apiBase}/api/auth/login?${query}`}>
					{t('Sign in with SSO')}
				</Button>
			</section>
		</main>
	);
}
