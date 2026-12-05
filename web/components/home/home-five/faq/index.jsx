"use client";

import { useCms } from "@/hooks/useCms";
import { SectionHead } from "@/components/ai/shared";

// FAQ band used on the FAQ, team and portfolio pages. Items come from the CMS FAQ collection.
function Faq({ heading = true }) {
	const cms = useCms();
	const page = cms.pages?.faq || {};
	const items = [...(cms.faq_columns?.["1"] || cms.faq_columns?.[1] || []), ...(cms.faq_columns?.["2"] || cms.faq_columns?.[2] || [])];
	const list = items.length ? items : cms.faq || [];
	if (!list.length) return null;
	return (
		<section className="agf-section ai-band ai-band--soft" id="faq">
			<div className={`agf-container ${heading ? "ai-faq-wrap" : "ai-faq-solo"}`}>
				{heading ? <SectionHead title={page.hero_title} /> : null}
				<div className="ai-faq">
					{list.map((item) => (
						<details key={item.question}>
							<summary>{item.question}</summary>
							<p>{item.answer}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

export default Faq;
