"use client";
import { useCms } from "@/hooks/useCms";
import { useLocalePrefix } from "@/hooks/useLocale";
import { withLocale } from "@/lib/i18n/config";

// Content for the AI-native pages lives in CMS page entries (pages.home_ai, pages.erp_ai,
// pages.musavir, pages.guvenlik). An admin "Sayfa" entry with the same slug and a JSON body
// overrides the defaults shipped in lib/cms/defaults*.json.
export function useAiPage(slug) {
	const cms = useCms();
	return cms.pages?.[slug] || {};
}

// Legal pages exist only in Turkish, so links to them never get a locale prefix.
const TR_ONLY = /^\/(privacy-policy|terms-and-condition|cookies-policy)/;

export function useHref() {
	const prefix = useLocalePrefix();
	return (path) => {
		if (!path) return path;
		if (/^(https?:|mailto:|tel:|#)/.test(path) || TR_ONLY.test(path)) return path;
		return withLocale(path, prefix);
	};
}

export function SectionHead({ eyebrow, title, subtitle, id, align = "left" }) {
	return (
		<div className={`ai-head ai-head--${align}`}>
			{eyebrow ? <p className="ai-eyebrow">{eyebrow}</p> : null}
			{title ? (
				<h2 className="agf-headline ai-h2" id={id}>
					{title}
				</h2>
			) : null}
			{subtitle ? <p className="ai-sub">{subtitle}</p> : null}
		</div>
	);
}

export function Tag({ children, tone = "line" }) {
	return <span className={`ai-tag ai-tag--${tone}`}>{children}</span>;
}

export function Frame({ children, label, className = "" }) {
	return (
		<div className={`ai-frame ${className}`}>
			<div className="ai-frame-bar" aria-hidden="true">
				<span />
				<span />
				<span />
				{label ? <em>{label}</em> : null}
			</div>
			{children}
		</div>
	);
}
