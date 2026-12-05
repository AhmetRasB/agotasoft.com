"use client";

import { useLocale } from "@/hooks/useLocale";
import { SectionHead, Tag, useHref } from "@/components/ai/shared";
import { findProduct, getCatalog, productHref, statusLabel } from "@/lib/solutions";
import { READY_COPY, READY_PRODUCTS, formatPrice } from "@/lib/i18n/readyProducts";
import { useLocalePrefix } from "@/hooks/useLocale";

// Pricing: live products with public prices, then the products that are not on sale yet.
// contact_only standard: no purchase, sign-up or payment action on any card.
function PriceCard({ entry, copy, catalog, locale, prefix, href }) {
	const found = findProduct(catalog, entry.slug);
	if (!found) return null;
	const { product } = found;
	return (
		<div className="ai-card ai-price">
			<div className="ai-agent-top">
				<span className="ai-icon" aria-hidden="true">
					<i className={product.icon}></i>
				</span>
				{entry.noPrice ? <Tag>{statusLabel(product, catalog.ui)}</Tag> : null}
			</div>
			<h3>{product.name}</h3>
			<p>{product.tagline}</p>
			<p className="ai-price-value">{entry.noPrice ? copy.noPrice : formatPrice(entry.price, copy.units[entry.price.per], locale)}</p>
			<div className="ai-price-actions">
				<a className={`agf-btn ${entry.noPrice ? "agf-btn--ghost" : "agf-btn--primary"}`} href={href(`/contact-us?urun=${entry.slug}#demo`)}>
					{entry.noPrice ? copy.join : copy.contact}
				</a>
				<a className="ai-link" href={productHref(product, prefix)}>
					{copy.cta} <i className="fas fa-arrow-right" aria-hidden="true"></i>
				</a>
			</div>
		</div>
	);
}

export default function PricingContent() {
	const locale = useLocale();
	const prefix = useLocalePrefix();
	const href = useHref();
	const copy = READY_COPY[locale] || READY_COPY.tr;
	const catalog = getCatalog(locale);
	const live = READY_PRODUCTS.filter((p) => !p.noPrice);
	const soon = READY_PRODUCTS.filter((p) => p.noPrice);
	const card = (entry) => <PriceCard key={entry.slug} entry={entry} copy={copy} catalog={catalog} locale={locale} prefix={prefix} href={href} />;

	return (
		<>
			<section className="agf-section ai-band">
				<div className="agf-container">
					<SectionHead title={copy.liveTitle} subtitle={copy.liveSub} />
					<div className="ai-grid3">{live.map(card)}</div>
				</div>
			</section>

			<section className="agf-section ai-band ai-band--soft">
				<div className="agf-container">
					<SectionHead title={copy.soonTitle} subtitle={copy.soonSub} />
					<div className="ai-grid3">{soon.map(card)}</div>
					<p className="ai-note ai-note--box">{copy.payNote}</p>
				</div>
			</section>

			<section className="ai-cta">
				<div className="agf-container ai-cta-inner">
					<div>
						<h2 className="agf-headline ai-h2">{copy.ctaTitle}</h2>
						<p>{copy.ctaText}</p>
					</div>
					<a className="agf-btn ai-btn-invert" href={href("/contact-us")}>
						{copy.ctaButton}
					</a>
				</div>
			</section>
		</>
	);
}
