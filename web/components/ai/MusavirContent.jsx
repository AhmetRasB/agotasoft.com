"use client";
import { AiCta, InfoBand, PageHero, StatusFeatures } from "./Sections";

export default function MusavirContent() {
	return (
		<>
			<PageHero slug="musavir" />
			<StatusFeatures slug="musavir" />
			<InfoBand slug="musavir" field="access" />
			<InfoBand slug="musavir" field="sample" buttonField />
			<AiCta slug="musavir" />
		</>
	);
}
