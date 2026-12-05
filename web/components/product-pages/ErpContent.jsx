"use client";

import { useCms } from "@/hooks/useCms";
import { useLocalePrefix } from "@/hooks/useLocale";
import StructuredData, { softwareApplication } from "@/components/common/StructuredData";
import { AgentsSection, AiCta, AiFaq, ModulesSection, PageHero, ProductTour, Roadmap, ScopeGrid } from "@/components/ai/Sections";

const SLUG = "erp_ai";

export default function ErpContent() {
	const cms = useCms();
	const prefix = useLocalePrefix();
	const page = cms.pages?.[SLUG] || {};

	return (
		<>
			<StructuredData
				data={softwareApplication({ name: page.title, description: page.hero?.subtitle, path: "/erp", prefix, image: page.hero?.image })}
			/>
			<PageHero slug={SLUG} />
			<ScopeGrid slug={SLUG} />
			<AgentsSection slug={SLUG} />
			<ProductTour slug={SLUG} />
			<ModulesSection slug={SLUG} />
			<Roadmap slug={SLUG} />
			<AiFaq slug={SLUG} />
			<AiCta slug={SLUG} />
		</>
	);
}
