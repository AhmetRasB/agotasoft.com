"use client";
// Renders a page from an ordered list of content blocks (cms.pages[slug].blocks).
// Every inner page uses the same building blocks as the home page, so the design stays in one
// place and translations are plain JSON. Block types: hero, features, steps, split, info, list,
// links, facts, roadmap, faq, cta.
import ResponsiveImage from "@/components/common/ResponsiveImage";
import { Frame, SectionHead, Tag, useAiPage, useHref } from "./shared";

function Actions({ block }) {
	const href = useHref();
	if (!block.cta_primary && !block.cta_secondary) return null;
	return (
		<div className="ai-actions">
			{block.cta_primary ? (
				<a className="agf-btn agf-btn--primary" href={href(block.cta_primary_url)}>
					{block.cta_primary}
				</a>
			) : null}
			{block.cta_secondary ? (
				<a className="agf-btn agf-btn--ghost" href={href(block.cta_secondary_url)}>
					{block.cta_secondary}
				</a>
			) : null}
		</div>
	);
}

function Hero({ block }) {
	return (
		<section className="ai-hero ai-hero--page">
			<div className="agf-container ai-center">
				{block.badge ? (
					<p className="ai-pill">
						<span className="ai-dot" aria-hidden="true"></span>
						{block.badge}
					</p>
				) : null}
				<h1 className="agf-headline ai-h1 ai-h1--page">{block.title}</h1>
				{block.subtitle ? <p className="ai-hero-sub">{block.subtitle}</p> : null}
				<Actions block={block} />
				{block.note ? <p className="ai-hero-note">{block.note}</p> : null}
			</div>
			{block.image ? (
				<div className="agf-container">
					<figure className="ai-stage ai-stage--plain">
						<Frame>
							<ResponsiveImage src={block.image} alt={block.image_alt || ""} priority sizes="(max-width: 1240px) calc(100vw - 48px), 1132px" />
						</Frame>
						{block.caption ? <figcaption className="ai-caption">{block.caption}</figcaption> : null}
					</figure>
				</div>
			) : null}
		</section>
	);
}

function Features({ block }) {
	const items = block.items || [];
	const cols = block.columns === 3 || items.length === 3 || items.length === 6 ? "ai-grid3" : block.columns === 2 ? "ai-two" : "ai-grid4";
	return (
		<section className={`agf-section ai-band ${block.soft ? "ai-band--soft" : ""}`} id={block.id}>
			<div className="agf-container">
				<SectionHead eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
				<div className={cols}>
					{items.map((item, i) => (
						<div className="ai-card ai-feature" key={item.title}>
							{block.numbered || item.status ? (
								<div className="ai-agent-top">
									{block.numbered ? <span className="ai-step-num">{String(i + 1).padStart(2, "0")}</span> : null}
									{item.icon && !block.numbered ? (
										<span className="ai-icon" aria-hidden="true">
											<i className={item.icon}></i>
										</span>
									) : null}
									{item.status ? <Tag tone={item.done ? "solid" : "line"}>{item.status}</Tag> : null}
								</div>
							) : item.icon ? (
								<span className="ai-icon" aria-hidden="true">
									<i className={item.icon}></i>
								</span>
							) : null}
							<h3>{item.title}</h3>
							<p>{item.text}</p>
							{item.bullets?.length ? (
								<ul className="ai-bullets">
									{item.bullets.map((b) => (
										<li key={b}>{b}</li>
									))}
								</ul>
							) : null}
						</div>
					))}
				</div>
				{block.note ? <p className="ai-note ai-note--box">{block.note}</p> : null}
			</div>
		</section>
	);
}

function Steps({ block }) {
	return (
		<section className={`agf-section ai-band ${block.soft ? "ai-band--soft" : ""}`}>
			<div className="agf-container">
				<SectionHead eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
				<ol className="ai-steps">
					{(block.items || []).map((step, i) => (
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

function Split({ block }) {
	const href = useHref();
	return (
		<section className={`agf-section ai-band ${block.soft ? "ai-band--soft" : ""}`}>
			<div className={`agf-container ai-split ${block.reverse ? "ai-split--reverse" : ""} ${block.image ? "" : "ai-split--text"}`}>
				<div className="ai-split-text">
					<SectionHead eyebrow={block.eyebrow} title={block.title} />
					{block.text ? <p className="ai-sub">{block.text}</p> : null}
					{block.bullets?.length ? (
						<ul className="ai-checks">
							{block.bullets.map((b) => (
								<li key={b}>
									<i className="fas fa-check" aria-hidden="true"></i>
									<span>{b}</span>
								</li>
							))}
						</ul>
					) : null}
					{block.link ? (
						<a className="ai-link" href={href(block.link)} {...(/^https?:/.test(block.link) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
							{block.link_label} <i className="fas fa-arrow-right" aria-hidden="true"></i>
						</a>
					) : null}
				</div>
				{block.image ? (
					<figure className={`ai-split-media ${block.phone ? "ai-split-media--phone" : ""}`}>
						{block.phone ? (
							<div className="ai-phone">
								<ResponsiveImage src={block.image} alt={block.image_alt || ""} sizes="320px" />
							</div>
						) : (
							<Frame>
								<ResponsiveImage src={block.image} alt={block.image_alt || ""} sizes="(max-width: 860px) calc(100vw - 48px), 600px" />
							</Frame>
						)}
						{block.caption ? <figcaption className="ai-caption">{block.caption}</figcaption> : null}
					</figure>
				) : block.aside?.length ? (
					<div className="ai-card ai-aside">
						{block.aside_title ? <p className="ai-eyebrow">{block.aside_title}</p> : null}
						<dl className="ai-facts">
							{block.aside.map((row) => (
								<div key={row.label}>
									<dt>{row.label}</dt>
									<dd>{row.value}</dd>
								</div>
							))}
						</dl>
					</div>
				) : null}
			</div>
		</section>
	);
}

function Info({ block }) {
	const href = useHref();
	const hasAction = block.button || block.link;
	return (
		<section className="agf-section--tight ai-band">
			<div className="agf-container">
				<div className={`ai-info ${hasAction ? "" : "ai-info--split"}`}>
					{hasAction ? (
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
					{block.button ? (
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

function List({ block }) {
	return (
		<section className="agf-section--tight ai-band">
			<div className="agf-container">
				<div className="ai-info ai-info--list">
					<h2 className="agf-headline ai-h3">{block.title}</h2>
					{block.text ? <p>{block.text}</p> : null}
					<ul>
						{(block.items || []).map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}

function Links({ block }) {
	const href = useHref();
	const items = block.items || [];
	return (
		<section className={`agf-section ai-band ${block.soft ? "ai-band--soft" : ""}`}>
			<div className="agf-container">
				<SectionHead eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
				<div className={items.length === 2 || items.length === 4 ? "ai-two" : "ai-grid3"}>
					{items.map((item) => {
						const external = /^https?:/.test(item.url || "");
						return (
							<a className="ai-card ai-trust" href={href(item.url)} key={item.title} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
								<div className="ai-agent-top">
									{item.eyebrow ? <p className="ai-eyebrow">{item.eyebrow}</p> : <span />}
									{item.tag ? <Tag tone={item.done ? "solid" : "line"}>{item.tag}</Tag> : null}
								</div>
								<h3 className="agf-headline">{item.title}</h3>
								<p>{item.text}</p>
								{item.link_label ? (
									<span className="ai-link">
										{item.link_label} <i className={`fas ${external ? "fa-arrow-up-right-from-square" : "fa-arrow-right"}`} aria-hidden="true"></i>
									</span>
								) : null}
							</a>
						);
					})}
				</div>
			</div>
		</section>
	);
}

function Facts({ block }) {
	return (
		<section className={`agf-section ai-band ${block.soft ? "ai-band--soft" : ""}`}>
			<div className="agf-container">
				<SectionHead eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
				<dl className="ai-facts ai-facts--wide">
					{(block.rows || []).map((row) => (
						<div key={row.label}>
							<dt>{row.label}</dt>
							<dd>{row.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}

function Roadmap({ block }) {
	return (
		<section className="agf-section ai-band ai-band--soft">
			<div className="agf-container">
				<SectionHead eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
				<ol className="ai-roadmap">
					{(block.items || []).map((step, i) => (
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

function Faq({ block }) {
	const items = block.items || [];
	if (!items.length) return null;
	return (
		<section className="agf-section ai-band">
			<div className="agf-container ai-faq-wrap">
				<SectionHead eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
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

function Cta({ block }) {
	const href = useHref();
	return (
		<section className="ai-cta">
			<div className="agf-container ai-cta-inner">
				<div>
					<h2 className="agf-headline ai-h2">{block.title}</h2>
					{block.text ? <p>{block.text}</p> : null}
				</div>
				<a className="agf-btn ai-btn-invert" href={href(block.url)}>
					{block.button}
				</a>
			</div>
		</section>
	);
}

const BLOCKS = { hero: Hero, features: Features, steps: Steps, split: Split, info: Info, list: List, links: Links, facts: Facts, roadmap: Roadmap, faq: Faq, cta: Cta };

export function Blocks({ blocks = [] }) {
	return blocks.map((block, i) => {
		const Block = BLOCKS[block.type];
		return Block ? <Block block={block} key={`${block.type}-${i}`} /> : null;
	});
}

export default function AiBlocks({ slug }) {
	const page = useAiPage(slug);
	return <Blocks blocks={page.blocks} />;
}
