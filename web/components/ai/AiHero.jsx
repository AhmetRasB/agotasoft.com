"use client";
import ResponsiveImage from "@/components/common/ResponsiveImage";
import { Frame, useAiPage, useHref } from "./shared";

function QueueCard({ queue }) {
	if (!queue) return null;
	return (
		<div className="ai-float ai-float--queue">
			<div className="ai-float-head">
				<strong>{queue.title}</strong>
				<span className="ai-count">{queue.count}</span>
			</div>
			<ul className="ai-queue">
				{(queue.items || []).map((item) => (
					<li key={item.text}>
						<div>
							<span className="ai-queue-agent">{item.agent}</span>
							<span className="ai-queue-text">{item.text}</span>
						</div>
						<span className="ai-mini-btn" aria-hidden="true">
							{queue.approve}
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}

function LedgerCard({ ledger }) {
	if (!ledger) return null;
	return (
		<div className="ai-float ai-float--ledger">
			<div className="ai-float-head">
				<strong>{ledger.title}</strong>
				<span className="ai-float-sub">{ledger.subtitle}</span>
			</div>
			<table className="ai-ledger">
				<thead>
					<tr>
						<th scope="col">
							<span className="ai-sr">{ledger.account || "Hesap"}</span>
						</th>
						<th scope="col">{ledger.debit}</th>
						<th scope="col">{ledger.credit}</th>
					</tr>
				</thead>
				<tbody>
					{(ledger.lines || []).map((line) => (
						<tr key={line.code}>
							<td>
								<code>{line.code}</code> {line.name}
							</td>
							<td>{line.debit || "—"}</td>
							<td>{line.credit || "—"}</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="ai-ledger-total">
				<i className="fas fa-check" aria-hidden="true"></i> {ledger.total}
			</p>
		</div>
	);
}

function AskCard({ ask }) {
	if (!ask) return null;
	return (
		<div className="ai-float ai-float--ask">
			<div className="ai-float-head">
				<strong>{ask.title}</strong>
			</div>
			<p className="ai-ask-q">{ask.question}</p>
			<p className="ai-ask-a">{ask.answer}</p>
		</div>
	);
}

export default function AiHero({ slug = "home_ai" }) {
	const page = useAiPage(slug);
	const hero = page.hero || {};
	const href = useHref();

	return (
		<section className="ai-hero">
			<div className="agf-container ai-center">
				{hero.badge ? (
					<p className="ai-pill">
						<span className="ai-dot" aria-hidden="true"></span>
						{hero.badge}
					</p>
				) : null}
				<h1 className="agf-headline ai-h1">{hero.title}</h1>
				<p className="ai-hero-sub">{hero.subtitle}</p>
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
			</div>

			<div className="agf-container">
				<figure className="ai-stage">
					<Frame className="ai-stage-frame">
						<ResponsiveImage
							src={hero.image}
							alt={hero.image_alt || ""}
							priority
							sizes="(max-width: 1240px) calc(100vw - 48px), 1132px"
						/>
					</Frame>
					<QueueCard queue={hero.queue} />
					<LedgerCard ledger={hero.ledger} />
					<AskCard ask={hero.ask} />
					{hero.caption ? <figcaption className="ai-caption">{hero.caption}</figcaption> : null}
				</figure>
			</div>
		</section>
	);
}
