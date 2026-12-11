import { App as AntApp, theme as antdTheme, ConfigProvider, type ThemeConfig } from 'antd';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

import { useLanguage } from '@/i18n';
export type ThemeMode = 'light' | 'dark';

export const colorThemes = [
	{ id: 'visionhub', name: 'VisionHub', color: '#8023c3' },
	{ id: 'amethyst', name: 'Amethyst', color: '#9333ea' },
	{ id: 'iris', name: 'Iris', color: '#6366f1' },
	{ id: 'indigo', name: 'Indigo', color: '#4f46e5' },
	{ id: 'royal-blue', name: 'Royal blue', color: '#2563eb' },
	{ id: 'ocean', name: 'Ocean', color: '#0284c7' },
	{ id: 'azure', name: 'Azure', color: '#0ea5e9' },
	{ id: 'cyan', name: 'Cyan', color: '#0891b2' },
	{ id: 'teal', name: 'Teal', color: '#0d9488' },
	{ id: 'jade', name: 'Jade', color: '#059669' },
	{ id: 'emerald', name: 'Emerald', color: '#10b981' },
	{ id: 'forest', name: 'Forest', color: '#15803d' },
	{ id: 'olive', name: 'Olive', color: '#4d7c0f' },
	{ id: 'lime', name: 'Lime', color: '#65a30d' },
	{ id: 'gold', name: 'Gold', color: '#ca8a04' },
	{ id: 'amber', name: 'Amber', color: '#d97706' },
	{ id: 'orange', name: 'Orange', color: '#ea580c' },
	{ id: 'tangerine', name: 'Tangerine', color: '#f97316' },
	{ id: 'coral', name: 'Coral', color: '#f05a47' },
	{ id: 'red', name: 'Red', color: '#dc2626' },
	{ id: 'crimson', name: 'Crimson', color: '#be123c' },
	{ id: 'rose', name: 'Rose', color: '#e11d48' },
	{ id: 'pink', name: 'Pink', color: '#db2777' },
	{ id: 'fuchsia', name: 'Fuchsia', color: '#c026d3' },
	{ id: 'orchid', name: 'Orchid', color: '#a21caf' },
	{ id: 'plum', name: 'Plum', color: '#7e22ce' },
	{ id: 'slate', name: 'Slate', color: '#475569' },
	{ id: 'graphite', name: 'Graphite', color: '#374151' },
	{ id: 'bronze', name: 'Bronze', color: '#92400e' },
	{ id: 'copper', name: 'Copper', color: '#b45309' }
] as const;

export type ColorThemeId = (typeof colorThemes)[number]['id'];

// Mirrors the :root and [data-theme='dark'] vars in styles.css. `primary` is the fill (white text on
// it), `primaryText` the ink; dark mode needs both because no one purple passes 4.5:1 for each.
const palettes = {
	light: {
		primary: '#8023c3',
		primaryText: '#8023c3',
		primaryStrong: '#681aa2',
		bg: '#f8f9fb',
		surface: '#ffffff',
		surface2: '#f3f4f6',
		text: '#151927',
		muted: '#667085',
		line: '#e5e7eb',
		lineStrong: '#7d8594',
		accentSoft: '#f4e8ff',
		ok: '#027a48',
		okBg: '#ecfdf3',
		warn: '#b7791f',
		warnText: '#92400e',
		warnBg: '#fff7e6',
		bad: '#b42318',
		badBg: '#fff0ee',
		info: '#175cd3',
		infoBg: '#eff8ff',
		// surface-2 55% over surface, as the old table header.
		tableHeaderBg: '#f8f9fa',
		buttonBorder: '#d1d5db',
		popoverShadow: '0 6px 14px rgb(16 24 40 / 0.08)',
		// Selected menu option: a deeper tint than hover, 6:1 text.
		optionSelectedBg: '#e2c6fa',
		optionSelectedText: '#681aa2',
		tagBg: 'rgba(21, 25, 39, 0.07)',
		tagText: 'rgba(21, 25, 39, 0.85)'
	},
	dark: {
		primary: '#9333ea',
		primaryText: '#c084fc',
		primaryStrong: '#c084fc',
		bg: '#030712',
		surface: '#10141f',
		surface2: '#1c2029',
		text: '#f2f5f8',
		muted: '#9ca3af',
		line: '#1f2937',
		lineStrong: '#6b7280',
		accentSoft: '#251333',
		ok: '#63d799',
		okBg: '#14251b',
		warn: '#f2bd5c',
		warnText: '#f2bd5c',
		warnBg: '#2b2315',
		bad: '#ff8a7a',
		badBg: '#2c1918',
		info: '#84caff',
		infoBg: '#102235',
		tableHeaderBg: '#171b25',
		buttonBorder: '#374151',
		popoverShadow: '0 8px 18px rgb(0 0 0 / 0.24)',
		optionSelectedBg: '#44206a',
		optionSelectedText: '#e9d5ff',
		tagBg: 'rgba(242, 245, 248, 0.07)',
		tagText: 'rgba(242, 245, 248, 0.85)'
	}
} as const;

function mix(color: string, target: string, amount: number) {
	const value = Number.parseInt(color.slice(1), 16);
	const targetValue = Number.parseInt(target.slice(1), 16);
	const channel = (shift: number) =>
		Math.round(((value >> shift) & 255) * (1 - amount) + ((targetValue >> shift) & 255) * amount);
	return `#${[channel(16), channel(8), channel(0)]
		.map(part => part.toString(16).padStart(2, '0'))
		.join('')}`;
}

function activePalette(mode: ThemeMode, colorTheme: ColorThemeId) {
	const accent = colorThemes.find(item => item.id === colorTheme) ?? colorThemes[0];
	const primary = mode === 'dark' ? mix(accent.color, '#ffffff', 0.2) : accent.color;
	const primaryText =
		mode === 'dark' ? mix(accent.color, '#ffffff', 0.55) : mix(accent.color, '#000000', 0.12);
	return {
		...palettes[mode],
		primary,
		primaryText,
		primaryStrong: mix(primary, mode === 'dark' ? '#ffffff' : '#000000', 0.2),
		accentSoft:
			mode === 'dark' ? mix(accent.color, '#030712', 0.78) : mix(accent.color, '#ffffff', 0.92),
		optionSelectedBg:
			mode === 'dark' ? mix(accent.color, '#030712', 0.52) : mix(accent.color, '#ffffff', 0.7),
		optionSelectedText:
			mode === 'dark' ? mix(accent.color, '#ffffff', 0.7) : mix(accent.color, '#000000', 0.26)
	};
}

function themeConfig(mode: ThemeMode, colorTheme: ColorThemeId): ThemeConfig {
	const c = activePalette(mode, colorTheme);
	const control = { colorBorder: c.lineStrong, colorTextPlaceholder: c.muted };
	return {
		algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
		token: {
			// Dialogs, drawers and popups appear instantly, as the old ones did.
			motion: false,
			// Selects, menus, pickers and tooltips share the old popover shadow.
			boxShadowSecondary: c.popoverShadow,
			// Drawer and dialog backdrops, as the old ones.
			colorBgMask: 'rgb(3 7 18 / 0.35)',
			colorPrimary: c.primary,
			colorBgBase: c.bg,
			colorTextBase: c.text,
			colorTextSecondary: c.muted,
			colorTextTertiary: c.muted,
			colorTextDescription: c.muted,
			colorBorder: c.line,
			colorBorderSecondary: c.line,
			// antd derives this from colorBgBase, which tints it blue in dark mode.
			colorBorderDisabled: c.line,
			colorBgLayout: c.bg,
			colorBgContainer: c.surface,
			colorBgElevated: c.surface,
			colorSuccess: c.ok,
			colorSuccessBg: c.okBg,
			colorSuccessText: c.ok,
			colorWarning: c.warn,
			colorWarningBg: c.warnBg,
			colorWarningText: c.warnText,
			colorError: c.bad,
			colorErrorBg: c.badBg,
			colorErrorText: c.bad,
			colorInfo: c.info,
			colorInfoBg: c.infoBg,
			colorInfoText: c.info,
			colorLink: c.primaryText,
			colorLinkHover: c.primaryText,
			fontFamily: 'var(--font-sans)',
			controlHeight: 36,
			borderRadius: 6
		},
		components: {
			Alert: {
				defaultPadding: '12px 14px',
				withDescriptionPadding: '12px 14px',
				withDescriptionIconSize: 18
			},
			Breadcrumb: {
				itemColor: c.muted,
				separatorColor: c.muted,
				lastItemColor: c.text,
				separatorMargin: 6
			},
			Button: {
				fontWeight: 500,
				paddingInline: 12,
				contentFontSizeSM: 12,
				paddingInlineSM: 8,
				defaultBorderColor: c.buttonBorder,
				defaultColor: c.text,
				// Hover and press only shade the background, as the old buttons did.
				defaultHoverBg: c.surface2,
				defaultHoverColor: c.text,
				defaultHoverBorderColor: c.buttonBorder,
				defaultActiveBg: c.surface2,
				defaultActiveColor: c.text,
				defaultActiveBorderColor: c.buttonBorder,
				colorPrimaryHover: c.primaryStrong,
				colorPrimaryActive: c.primaryStrong,
				// Disabled buttons fade instead (styles.css), so keep their enabled colours.
				colorBgContainerDisabled: c.surface,
				colorTextDisabled: c.text,
				borderColorDisabled: c.buttonBorder,
				dangerShadow: 'none',
				defaultShadow: 'none',
				primaryShadow: 'none'
			},
			Tag: { defaultBg: c.tagBg, defaultColor: c.tagText, fontSizeSM: 11, borderRadiusSM: 5 },
			Empty: { colorTextDescription: c.text },
			Checkbox: { colorBorder: c.lineStrong },
			Switch: { colorTextQuaternary: c.lineStrong, colorTextTertiary: c.muted },
			Layout: { bodyBg: c.bg, siderBg: c.surface, headerBg: c.surface },
			Menu: {
				itemBg: 'transparent',
				subMenuItemBg: 'transparent',
				itemColor: c.muted,
				itemHoverColor: c.text,
				itemHoverBg: c.surface2,
				itemActiveBg: c.accentSoft,
				itemSelectedBg: c.accentSoft,
				itemSelectedColor: c.primaryText,
				groupTitleColor: c.muted,
				activeBarBorderWidth: 0,
				itemHeight: 28,
				// Vertical margins collapse, so 2 gives the old 2px gap between items.
				itemMarginBlock: 2,
				itemMarginInline: 0,
				itemBorderRadius: 6,
				itemPaddingInline: 9,
				iconMarginInlineEnd: 10
			},
			// The old inputs used the browser's normal line height, which sets textarea height.
			Input: { ...control, lineHeight: 17 / 14, paddingBlock: 9, paddingInline: 10 },
			InputNumber: control,
			Select: {
				...control,
				controlHeight: 40,
				// Arrow and clear icons, which were text-coloured before.
				colorTextQuaternary: c.text,
				// Active options are light purple as the old menus; selected ones a deeper purple.
				optionHeight: 36,
				optionPadding: '7px 8px',
				optionActiveBg: c.accentSoft,
				optionSelectedBg: c.optionSelectedBg,
				optionSelectedColor: c.optionSelectedText,
				optionSelectedFontWeight: 500,
				controlItemBgActiveHover: c.optionSelectedBg,
				borderRadiusLG: 6
			},
			DatePicker: { ...control, colorTextQuaternary: c.text, presetsWidth: 180 },
			Dropdown: {
				paddingBlock: 8,
				controlPaddingHorizontal: 10,
				fontSize: 13,
				lineHeight: 16 / 13,
				paddingXXS: 6,
				borderRadiusSM: 6,
				controlItemBgHover: c.surface2
			},
			// Paddings and the footer divider live in styles.css (.confirm-dialog).
			Modal: {
				titleFontSize: 16,
				titleLineHeight: 21 / 16,
				fontWeightStrong: 700,
				borderRadiusLG: 8
			},
			Tooltip: {
				colorBgSpotlight: c.surface,
				colorTextLightSolid: c.text,
				fontSize: 12,
				maxWidth: 260
			},
			Tabs: {
				itemSelectedColor: c.primaryText,
				itemHoverColor: c.primaryText,
				inkBarColor: c.primaryText
			},
			Radio: {
				colorPrimary: c.primaryText,
				colorPrimaryHover: c.primaryText,
				colorBorder: c.lineStrong
			},
			Segmented: {
				trackBg: c.surface2,
				itemColor: c.muted,
				itemHoverColor: c.text,
				itemSelectedBg: c.accentSoft,
				itemSelectedColor: c.primaryText,
				// Outlines the selected option so it reads at a glance in both themes.
				boxShadowTertiary: `0 0 0 1px ${c.primaryText}`
			},
			// Uppercase and letter-spacing for headers live in styles.css (no tokens for them).
			Table: {
				headerBg: c.tableHeaderBg,
				headerColor: c.muted,
				headerSplitColor: 'transparent',
				fontWeightStrong: 600,
				cellPaddingBlock: 11,
				cellPaddingInline: 10,
				cellPaddingBlockMD: 11,
				cellPaddingInlineMD: 10,
				cellPaddingBlockSM: 9,
				cellPaddingInlineSM: 10,
				lineHeight: 1.25,
				rowHoverBg: `${c.text}14`
			}
		}
	};
}

function initialTheme(): ThemeMode {
	const stored = localStorage.getItem('theme');
	if (stored === 'light' || stored === 'dark') return stored;
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initialColorTheme(): ColorThemeId {
	const stored = localStorage.getItem('visionhub-color-theme');
	return colorThemes.some(item => item.id === stored) ? (stored as ColorThemeId) : 'visionhub';
}

type ThemeContextValue = {
	theme: ThemeMode;
	toggleTheme: () => void;
	colorTheme: ColorThemeId;
	setColorTheme: (theme: ColorThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
	theme: 'light',
	toggleTheme: () => {},
	colorTheme: 'visionhub',
	setColorTheme: () => {}
});

export function useTheme() {
	return useContext(ThemeContext);
}

export function ThemeProvider(props: { children: ReactNode }) {
	const { locale } = useLanguage();
	const [theme, setTheme] = useState(initialTheme);
	const [colorTheme, setColorThemeState] = useState(initialColorTheme);
	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		document.documentElement.dataset.colorTheme = colorTheme;
		const palette = activePalette(theme, colorTheme);
		const root = document.documentElement.style;
		root.setProperty('--primary', palette.primary);
		root.setProperty('--primary-strong', palette.primaryStrong);
		root.setProperty('--accent', palette.primary);
		root.setProperty('--accent-soft', palette.accentSoft);
	}, [theme, colorTheme]);
	function toggleTheme() {
		const next = theme === 'dark' ? 'light' : 'dark';
		localStorage.setItem('theme', next);
		setTheme(next);
	}
	function setColorTheme(next: ColorThemeId) {
		localStorage.setItem('visionhub-color-theme', next);
		setColorThemeState(next);
	}
	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, colorTheme, setColorTheme }}>
			{/* virtual={false}: virtual lists render options without role="option". */}
			<ConfigProvider
				locale={locale}
				theme={themeConfig(theme, colorTheme)}
				virtual={false}
				wave={{ disabled: true }}
				tag={{ variant: 'filled' }}
			>
				<AntApp component={false}>{props.children}</AntApp>
			</ConfigProvider>
		</ThemeContext.Provider>
	);
}
