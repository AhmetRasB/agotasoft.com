"use client";
import { useState } from "react";
import ResponsiveImage from "@/components/common/ResponsiveImage";
import { Frame, SectionHead, Tag, useAiPage, useHref } from "./shared";

export function HowItWorks({ slug = "home_ai" }) {
	const how = useAiPage(slug).how;
	if (!how) return null;
	return (
		<section className="agf-section ai-band">
			<div className="agf-container">
				<SectionHead eyebrow={how.eyebrow} title={how.title} />
				<ol className="ai-steps">
					{(how.steps || []).map((step, i) => (
						<li key={step.title}>
							<span className="ai-step-num">{String(i + 1).padStart(2, "0")}</span>
							<h3>{step.title}</h3>
							<p>{step.text}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

export function AgentsSection({ slug = "home_ai" }) {
	const agents = useAiPage(slug).agents;
	if (!agents) return null;
	return (
		<section className="agf-section ai-band ai-band--soft" id="ajanlar">
			<div className="agf-container">
				<div className="ai-head-row">
					<SectionHead eyebrow={agents.eyebrow} title={agents.title} />
					<p className="ai-sub ai-head-aside">{agents.subtitle}</p>
				</div>
				<div className="ai-agents">
					{(agents.items || []).map((agent) => (
						<article className="ai-card ai-agent" key={agent.key}>
							<div className="ai-agent-top">
								<span className="ai-icon" aria-hidden="true">
									<i className={agent.icon}></i>
								</span>
								<Tag>{agents.badge}</Tag>
							</div>
							<h3>{agent.title}</h3>
							<p className="ai-agent-text">{agent.text}</p>
							<dl className="ai-agent-meta">
								<div>
									<dt>{agents.trigger_label}</dt>
									<dd>{agent.trigger}</dd>
								</div>
								<div>
									<dt>{agents.prepares_label}</dt>
									<dd>{agent.prepares}</dd>
								</div>
								<div>
									<dt>{agents.approval_label}</dt>
									<dd>{agent.approval}</dd>
								</div>
							</dl>
						</article>
					))}
				</div>
				{agents.next ? (
					<div className="ai-next">
						<Tag tone="soft">{agents.next.badge}</Tag>
						<p>
							<strong>{agents.next.title}.</strong> {agents.next.text}
						</p>
					</div>
				) : null}
			</div>
		</section>
	);
}

export function ProductTour({ slug = "home_ai" }) {
	const tour = useAiPage(slug).tour;
	const tabs = tour?.tabs || [];
	const [active, setActive] = useState(0);
	if (!tabs.length) return null;
	const current = tabs[Math.min(active, tabs.length - 1)];

	const onKey = (event) => {
		const dir = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
		if (!dir) return;
		event.preventDefault();
		const next = (active + dir + tabs.length) % tabs.length;
		setActive(next);
		document.getElementById(`ai-tab-${tabs[next].key}`)?.focus();
	};

	return (
		<section className="agf-section ai-band" id="tur">
			<div className="agf-container">
				<SectionHead eyebrow={tour.eyebrow} title={tour.title} subtitle={tour.subtitle} />
				<div className="ai-tabs" role="tablist" aria-label={tour.title} onKeyDown={onKey}>
					{tabs.map((tab, i) => (
						<button
							key={tab.key}
							id={`ai-tab-${tab.key}`}
							type="button"
							role="tab"
							aria-selected={i === active}
							aria-controls="ai-tabpanel"
							tabIndex={i === active ? 0 : -1}
							className={`ai-tab ${i === active ? "is-active" : ""}`}
							onClick={() => setActive(i)}
						>
							{tab.label}
						</button>
					))}
				</div>
				<div className="ai-tabpanel" id="ai-tabpanel" role="tabpanel" aria-labelledby={`ai-tab-${current.key}`}>
					<p className="ai-tab-text">{current.text}</p>
					<figure className={`ai-tour-figure ${current.mobile ? "is-mobile" : ""}`}>
						{current.mobile ? (
							<div className="ai-phone">
								<ResponsiveImage src={current.image} alt={current.alt} sizes="320px" />
							</div>
						) : (
							<Frame>
								<ResponsiveImage src={current.image} alt={current.alt} sizes="(max-width: 1240px) calc(100vw - 48px), 1132px" />
							</Frame>
						)}
						<figcaption className="ai-caption">{tour.caption}</figcaption>
					</figure>
				</div>
			</div>
		</section>
	);
}

export function ModulesSection({ slug = "home_ai" }) {
	const modules = useAiPage(slug).modules;
	const href = useHref();
	if (!modules) return null;
	return (
		<section className="agf-section ai-band" id="moduller">
			<div className="agf-container">
				<SectionHead eyebrow={modules.eyebrow} title={modules.title} subtitle={modules.subtitle} />
				<div className="ai-modules">
					<div className="ai-card ai-core">
						<div className="ai-core-head">
							<h3>{modules.core_title}</h3>
							<Tag tone="solid">{modules.core_badge}</Tag>
						</div>
						<ul>
							{(modules.core || []).map((item) => (
								<li key={item}>
									<i className="fas fa-check" aria-hidden="true"></i>
									{item}
								</li>
							))}
						</ul>
					</div>
					<div className="ai-groups">
						{(modules.groups || []).map((group) => (
							<div className="ai-group" key={group.name}>
								<h3>{group.name}</h3>
								<ul>
									{group.items.map((item) => (
										<li key={item.name}>
											<a className="ai-chip" href={href(`/solutions/${item.slug}`)}>
												{item.name}
												<small>{modules.roadmap_badge}</small>
											</a>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
				{modules.note ? <p className="ai-note">{modules.note}</p> : null}
			</div>
		</section>
	);
}

export function TrustCards({ slug = "home_ai" }) {
	const trust = useAiPage(slug).trust;
	const href = useHref();
	if (!trust?.cards?.length) return null;
	return (
		<section className="agf-section ai-band ai-band--soft">
			<div className={`agf-container ${trust.cards.length === 3 ? "ai-grid3" : "ai-two"}`}>
				{trust.cards.map((card) => (
					<a className="ai-card ai-trust" href={href(card.link)} key={card.title}>
						<p className="ai-eyebrow">{card.eyebrow}</p>
						<h3 className="agf-headline">{card.title}</h3>
						<p>{card.text}</p>
						<span className="ai-link">
							{card.link_label} <i className="fas fa-arrow-right" aria-hidden="true"></i>
						</span>
					</a>
				))}
			</div>
		</section>
	);
}

export function ReadyProducts({ slug = "home_ai" }) {
	const ready = useAiPage(slug).ready;
	const href = useHref();
	if (!ready?.items?.length) return null;
	return (
		<section className="agf-section ai-band">
			<div className="agf-container">
				<SectionHead eyebrow={ready.eyebrow} title={ready.title} subtitle={ready.subtitle} />
				<ul className="ai-ready">
					{ready.items.map((item) => (
						<li key={item.name}>
							<a
								href={href(item.href)}
								{...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
							>
								<span className="ai-ready-name">
									{item.name}
									{item.beta ? <Tag>{ready.beta}</Tag> : null}
								</span>
								<span className="ai-ready-tag">{item.tagline}</span>
								<i className={`fas ${item.external ? "fa-arrow-up-right-from-square" : "fa-arrow-right"}`} aria-hidden="true"></i>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

export function AiCta({ slug = "home_ai" }) {
	const cta = useAiPage(slug).cta;
	const href = useHref();
	if (!cta) return null;
	return (
		<section className="ai-cta">
			<div className="agf-container ai-cta-inner">
				<div>
					<h2 className="agf-headline ai-h2">{cta.title}</h2>
					<p>{cta.text}</p>
				</div>
				<a className="agf-btn ai-btn-invert" href={href(cta.url)}>
					{cta.button}
				</a>
			</div>
		</section>
	);
}

// Simple page hero with a framed screenshot (ERP and Müşavir pages).
export function PageHero({ slug }) {
	const hero = useAiPage(slug).hero || {};
	const href = useHref();
	return (
		<section className="ai-hero ai-hero--page">
			<div className="agf-container ai-center">
				{hero.badge ? (
					<p className="ai-pill">
						<span className="ai-dot" aria-hidden="true"></span>
						{hero.badge}
					</p>
				) : null}
				<h1 className="agf-headline ai-h1 ai-h1--page">{hero.title}</h1>
				<p className="ai-hero-sub">{hero.subtitle}</p>
				{hero.cta_primary ? (
					<div className="ai-actions">
						<a className="agf-btn agf-btn--primary" href={href(hero.cta_primary_url)}>
							{hero.cta_primary}
						</a>
						{hero.cta_secondary ? (
							<a className="agf-btn agf-btn--ghost" href={href(hero.cta_secondary_url)}>
								{hero.cta_secondary}
							</a>
						) : null}
					</div>
				) : null}
			</div>
			{hero.image ? (
				<div className="agf-container">
					<figure className="ai-stage ai-stage--plain">
						<Frame>
							<ResponsiveImage src={hero.image} alt={hero.image_alt || ""} priority sizes="(max-width: 1240px) calc(100vw - 48px), 1132px" />
						</Frame>
						{hero.caption ? <figcaption className="ai-caption">{hero.caption}</figcaption> : null}
					</figure>
				</div>
			) : null}
		</section>
	);
}

export function ScopeGrid({ slug = "erp_ai" }) {
	const scope = useAiPage(slug).scope;
	if (!scope) return null;
	return (
		<section className="agf-section ai-band" id="kapsam">
			<div className="agf-container">
				<SectionHead eyebrow={scope.eyebrow} title={scope.title} subtitle={scope.subtitle} />
				<div className="ai-grid4">
					{(scope.items || []).map((item) => (
						<div className="ai-card ai-feature" key={item.title}>
							<span className="ai-icon" aria-hidden="true">
								<i className={item.icon}></i>
							</span>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</div>
					))}
				</div>
				{scope.edoc_note ? <p className="ai-note ai-note--box">{scope.edoc_note}</p> : null}
			</div>
		</section>
	);
}

// One table for what is in V1, what comes later and what the ERP will not do.
const SCOPE_TONE = { v1: "solid", later: "line", no: "soft" };
export function ScopeTable({ slug = "erp_ai" }) {
	const table = useAiPage(slug).scope_table;
	if (!table) return null;
	return (
		<section className="agf-section ai-band" id="kapsam">
			<div className="agf-container">
				<SectionHead eyebrow={table.eyebrow} title={table.title} subtitle={table.subtitle} />
				<div className="ai-scope-wrap">
					<table className="ai-scope">
						<thead>
							<tr>
								<th scope="col">{table.cols.area}</th>
								<th scope="col">{table.cols.item}</th>
								<th scope="col">{table.cols.status}</th>
							</tr>
						</thead>
						<tbody>
							{table.rows.map((row) => (
								<tr key={row.key} className={`is-${row.status}`}>
									<th scope="row">{row.area}</th>
									<td>{row.item}</td>
									<td>
										<Tag tone={SCOPE_TONE[row.status]}>{table.status[row.status]}</Tag>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="ai-note">{table.legend}</p>
			</div>
		</section>
	);
}

export function Roadmap({ slug = "erp_ai" }) {
	const roadmap = useAiPage(slug).roadmap;
	if (!roadmap) return null;
	return (
		<section className="agf-section ai-band ai-band--soft">
			<div className="agf-container">
				<SectionHead eyebrow={roadmap.eyebrow} title={roadmap.title} />
				<ol className="ai-roadmap">
					{(roadmap.steps || []).map((step, i) => (
						<li key={step.title} className={i === 0 ? "is-now" : ""}>
							<span className="ai-roadmap-when">{step.when}</span>
							<h3>{step.title}</h3>
							<p>{step.text}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

export function AiFaq({ slug = "erp_ai" }) {
	const page = useAiPage(slug);
	const items = page.faq || [];
	if (!items.length) return null;
	return (
		<section className="agf-section ai-band">
			<div className="agf-container ai-faq-wrap">
				<SectionHead title={page.faq_title} />
				<div className="ai-faq">
					{items.map((item) => (
						<details key={item.q}>
							<summary>{item.q}</summary>
							<p>{item.a}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

// Feature grid with a status tag per card (Müşavir page).
export function StatusFeatures({ slug = "musavir" }) {
	const page = useAiPage(slug);
	const features = page.features || [];
	if (!features.length) return null;
	return (
		<section className="agf-section ai-band">
			<div className="agf-container">
				<SectionHead eyebrow={page.features_eyebrow} title={page.features_title} />
				<div className="ai-grid4">
					{features.map((item, i) => (
						<div className="ai-card ai-feature" key={item.title}>
							<div className="ai-agent-top">
								<span className="ai-step-num">{String(i + 1).padStart(2, "0")}</span>
								<Tag tone={item.done || (item.done === undefined && item.status === features[0].status) ? "solid" : "line"}>{item.status}</Tag>
							</div>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export function InfoBand({ slug, field, buttonField }) {
	const block = useAiPage(slug)[field];
	const href = useHref();
	if (!block) return null;
	return (
		<section className="agf-section--tight ai-band">
			<div className="agf-container">
				<div className={`ai-info ${block.button || block.link ? "" : "ai-info--split"}`}>
					{block.button || block.link ? (
						<div>
							<h2 className="agf-headline ai-h3">{block.title}</h2>
							<p>{block.text}</p>
						</div>
					) : (
						<>
							<h2 className="agf-headline ai-h3">{block.title}</h2>
							<p>{block.text}</p>
						</>
					)}
					{buttonField && block.button ? (
						<a className="agf-btn agf-btn--ghost" href={href(block.url)}>
							{block.button}
						</a>
					) : null}
					{block.link ? (
						<a className="ai-link" href={href(block.link)}>
							{block.link_label} <i className="fas fa-arrow-right" aria-hidden="true"></i>
						</a>
					) : null}
				</div>
			</div>
		</section>
	);
}

export function Principles({ slug = "guvenlik" }) {
	const page = useAiPage(slug);
	const items = page.principles || [];
	if (!items.length) return null;
	return (
		<section className="agf-section ai-band">
			<div className="agf-container">
				<SectionHead title={page.principles_title} />
				<div className="ai-grid3">
					{items.map((item) => (
						<div className="ai-card ai-feature" key={item.title}>
							<span className="ai-icon" aria-hidden="true">
								<i className={item.icon}></i>
							</span>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export function TodoList({ slug = "guvenlik" }) {
	const todo = useAiPage(slug).todo;
	if (!todo) return null;
	return (
		<section className="agf-section--tight ai-band">
			<div className="agf-container">
				<div className="ai-info ai-info--list">
					<h2 className="agf-headline ai-h3">{todo.title}</h2>
					<ul>
						{(todo.items || []).map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
