"use client";

import SingleTeamMember from "./SingleTeamMember";
import { useCms } from "@/hooks/useCms";
import { SectionHead } from "@/components/ai/shared";

export default function TeamMembers() {
	const cms = useCms();
	const page = cms.pages?.team || {};
	const columns = cms.team_columns?.length ? cms.team_columns : [[], [], [], []];
	const members = columns.flat();

	return (
		<section className="agf-section ai-band">
			<div className="agf-container">
				<SectionHead title={page.hero_title} />
				<div className="ai-team">
					{members.map((item, index) => (
						<SingleTeamMember key={item.name + index} member={item} />
					))}
				</div>
			</div>
		</section>
	);
}
