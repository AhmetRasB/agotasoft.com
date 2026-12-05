"use client";

import { useCmsItem } from "@/hooks/useCmsItem";
import { useLocale } from "@/hooks/useLocale";
import { Tag } from "@/components/ai/shared";

// Client project detail. No screenshots: the old visuals described these custom projects as ERP
// installations, which they are not.
export const PORTFOLIO_LABELS = {
	tr: { client: "Müşteri", work: "Yaptığımız iş", status: "Durum", site: "Web sitesi", visit: "Siteyi aç", summary: "Proje özeti", objective: "Amaç", scope: "Kapsam", sector: "Sektör", notes: "Notlar", feedback: "Müşteri görüşü", related: "Diğer projeler", more: "Projeyi incele" },
	en: { client: "Client", work: "What we built", status: "Status", site: "Website", visit: "Open site", summary: "Project summary", objective: "Goal", scope: "Scope", sector: "Sector", notes: "Notes", feedback: "Client feedback", related: "Other projects", more: "View project" },
	ru: { client: "Клиент", work: "Что мы сделали", status: "Статус", site: "Сайт", visit: "Открыть сайт", summary: "О проекте", objective: "Цель", scope: "Объём работ", sector: "Отрасль", notes: "Заметки", feedback: "Отзыв клиента", related: "Другие проекты", more: "Подробнее о проекте" },
	uz: { client: "Mijoz", work: "Biz nima qildik", status: "Holat", site: "Veb-sayt", visit: "Saytni ochish", summary: "Loyiha haqida", objective: "Maqsad", scope: "Ko'lam", sector: "Soha", notes: "Izohlar", feedback: "Mijoz fikri", related: "Boshqa loyihalar", more: "Loyihani ko'rish" },
	tk: { client: "Müşderi", work: "Eden işimiz", status: "Ýagdaýy", site: "Web sahypa", visit: "Sahypany açmak", summary: "Taslama barada", objective: "Maksat", scope: "Gerim", sector: "Pudak", notes: "Bellikler", feedback: "Müşderiniň pikiri", related: "Beýleki taslamalar", more: "Taslamany görmek" },
};

function PortfolioDetails({ itemSlug }) {
	const item = useCmsItem("portfolio", itemSlug);
	const locale = useLocale();
	const t = PORTFOLIO_LABELS[locale] || PORTFOLIO_LABELS.tr;
	const [kind, ...rest] = String(item.category_label || "").split("·");
	const detail = rest.join("·").trim();
	const sections = [
		[t.objective, item.objective],
		[t.scope, item.scope],
		[t.sector, item.audience],
		[t.notes, item.research],
	].filter(([, text]) => text);

	return (
		<section className="agf-section ai-band">
			<div className="agf-container ai-split ai-split--text">
				<div className="ai-split-text">
					{detail ? <Tag>{kind.trim()}</Tag> : null}
					{item.overview ? (
						<>
							<h2 className="agf-headline ai-h2" style={{ marginTop: 16 }}>
								{t.summary}
							</h2>
							<p className="ai-sub">{item.overview}</p>
						</>
					) : null}
					{sections.length ? (
						<div className="ai-two" style={{ marginTop: 32 }}>
							{sections.map(([title, text]) => (
								<div className="ai-card" key={title}>
									<h3>{title}</h3>
									<p>{text}</p>
								</div>
							))}
						</div>
					) : null}
					{item.feedback ? (
						<div className="ai-card" style={{ marginTop: 24 }}>
							<h3>{t.feedback}</h3>
							<p>{item.feedback}</p>
						</div>
					) : null}
				</div>
				<div className="ai-card ai-aside">
					<dl className="ai-facts">
						<div>
							<dt>{t.client}</dt>
							<dd>{item.client || item.title}</dd>
						</div>
						{detail || kind ? (
							<div>
								<dt>{t.work}</dt>
								<dd>{detail || kind}</dd>
							</div>
						) : null}
						{item.date ? (
							<div>
								<dt>{t.status}</dt>
								<dd>{item.date}</dd>
							</div>
						) : null}
						{item.website ? (
							<div>
								<dt>{t.site}</dt>
								<dd>
									<a className="ai-link" href={item.website} target="_blank" rel="noopener noreferrer">
										{t.visit} <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
									</a>
								</dd>
							</div>
						) : null}
					</dl>
				</div>
			</div>
		</section>
	);
}

export default PortfolioDetails;
