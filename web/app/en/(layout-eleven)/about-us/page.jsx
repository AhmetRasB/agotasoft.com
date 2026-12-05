import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "About us | AgotaSoft",
	description: "AgotaSoft is a two-person team building an AI-native ERP for Turkish SMEs. What we do, how we work and which products are live today.",
	author: "AgotaSoft",
	alternates: buildAlternates("/about-us", "en"),
	openGraph: { title: "About us | AgotaSoft", description: "AgotaSoft is a two-person team building an AI-native ERP for Turkish SMEs. What we do, how we work and which products are live today.", type: "website", url: "https://agotasoft.com/en/about-us" },
	twitter: { card: "summary_large_image", title: "About us | AgotaSoft", description: "AgotaSoft is a two-person team building an AI-native ERP for Turkish SMEs. What we do, how we work and which products are live today." },
};

export default function Page() {
	return <AiBlocks slug="about_ai" />;
}
