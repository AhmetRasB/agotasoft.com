"use client";

import Link from "next/link";
import { useCms } from "@/hooks/useCms";
import { useLocalePrefix } from "@/hooks/useLocale";
import { itemPath } from "@/lib/cms/itemSlug";
import { SectionHead, Tag } from "@/components/ai/shared";

// Client projects. The label before "·" (e.g. "Özel yazılım projesi") is shown as a tag, the rest as
// the project type, so a custom project is never read as an AgotaSoft ERP installation.
function PortfolioList() {
	const cms = useCms();
	const page = cms.pages?.portfolio || {};
	const items = cms.portfolio || [];
	const prefix = useLocalePrefix();

	return (
		<section className="agf-section ai-band">
			<div className="agf-container">
				<SectionHead title={page.hero_title} />
				<div className="ai-grid3">
					{items.map((item, index) => {
						const [kind, ...rest] = String(item.category_label || "").split("·");
						const detail = rest.join("·").trim();
						return (
							<Link className="ai-card ai-trust" href={`${prefix}${itemPath("portfolio", item)}`} key={item.title + index}>
								<div className="ai-agent-top">
									{detail ? <Tag>{kind.trim()}</Tag> : <span />}
									{item.date ? <span className="ai-eyebrow">{item.date}</span> : null}
								</div>
								<h3 className="agf-headline">{item.title}</h3>
								<p>{detail || kind}</p>
								{item.overview ? <p className="ai-card-more">{item.overview}</p> : null}
								<span className="ai-link">
									{page.more_label || "Projeyi incele"} <i className="fas fa-arrow-right" aria-hidden="true"></i>
								</span>
							</Link>
						);
					})}
				</div>
			</div>
		</section>
	);
}

export default PortfolioList;
