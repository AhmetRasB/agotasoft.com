"use client";
import { AiCta, InfoBand, PageHero, Principles, TodoList } from "./Sections";

export default function GuvenlikContent() {
	return (
		<>
			<PageHero slug="guvenlik" />
			<Principles slug="guvenlik" />
			<InfoBand slug="guvenlik" field="kvkk" />
			<TodoList slug="guvenlik" />
			<AiCta slug="guvenlik" />
		</>
	);
}
