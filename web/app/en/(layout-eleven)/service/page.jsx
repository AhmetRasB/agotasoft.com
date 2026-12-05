import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Solutions | AgotaSoft ERP, modules and ready products",
	description: "The AgotaSoft ERP core, upcoming modules, ready products you can use today and a custom software service.",
	author: "AgotaSoft",
	alternates: buildAlternates("/service", "en"),
	openGraph: { title: "Solutions | AgotaSoft ERP, modules and ready products", description: "The AgotaSoft ERP core, upcoming modules, ready products you can use today and a custom software service.", type: "website", url: "https://agotasoft.com/en/service" },
	twitter: { card: "summary_large_image", title: "Solutions | AgotaSoft ERP, modules and ready products", description: "The AgotaSoft ERP core, upcoming modules, ready products you can use today and a custom software service." },
};

export default function Page() {
	return <AiBlocks slug="service_ai" />;
}
