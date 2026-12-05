"use client";

import Link from "next/link";
import { useCmsList } from "@/hooks/useCmsItem";
import { useLocale, useLocalePrefix } from "@/hooks/useLocale";
import { itemPath, itemSlug as toSlug } from "@/lib/cms/itemSlug";
import { SectionHead, Tag } from "@/components/ai/shared";
import { PORTFOLIO_LABELS } from "./PortfolioDetails";

function RelatedProject({ itemSlug }) {
	const prefix = useLocalePrefix();
	const locale = useLocale();
	const t = PORTFOLIO_LABELS[locale] || PORTFOLIO_LABELS.tr;
	const items = useCmsList("portfolio");
	const related = items.filter((item) => toSlug(item) !== toSlug({ slug: itemSlug })).slice(0, 2);
	if (!related.length) return null;

	return (
		<section className="agf-section ai-band ai-band--soft">
			<div className="agf-container">
				<SectionHead title={t.related} />
				<div className="ai-two">
					{related.map((item) => {
						const [kind, ...rest] = String(item.category_label || "").split("·");
						const detail = rest.join("·").trim();
						return (
							<Link className="ai-card ai-trust" href={`${prefix}${itemPath("portfolio", item)}`} key={item.title}>
								<div className="ai-agent-top">{detail ? <Tag>{kind.trim()}</Tag> : <span />}</div>
								<h3 className="agf-headline">{item.title}</h3>
								<p>{detail || kind}</p>
								<span className="ai-link">
									{t.more} <i className="fas fa-arrow-right" aria-hidden="true"></i>
								</span>
							</Link>
						);
					})}
				</div>
			</div>
		</section>
	);
}

export default RelatedProject;
