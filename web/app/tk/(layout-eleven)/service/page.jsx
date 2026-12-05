import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Çözgütlerimiz | AgotaSoft ERP, modullar we taýýar önümler",
	description: "AgotaSoft ERP özeni, ýakynda geljek modullar, häzir ulanyp bolýan taýýar önümler we ýörite programma hyzmaty.",
	author: "AgotaSoft",
	alternates: buildAlternates("/service", "tk"),
	openGraph: { title: "Çözgütlerimiz | AgotaSoft ERP, modullar we taýýar önümler", description: "AgotaSoft ERP özeni, ýakynda geljek modullar, häzir ulanyp bolýan taýýar önümler we ýörite programma hyzmaty.", type: "website", url: "https://agotasoft.com/tk/service" },
	twitter: { card: "summary_large_image", title: "Çözgütlerimiz | AgotaSoft ERP, modullar we taýýar önümler", description: "AgotaSoft ERP özeni, ýakynda geljek modullar, häzir ulanyp bolýan taýýar önümler we ýörite programma hyzmaty." },
};

export default function Page() {
	return <AiBlocks slug="service_ai" />;
}
