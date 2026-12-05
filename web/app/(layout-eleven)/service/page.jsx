import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Çözümlerimiz | AgotaSoft ERP, modüller ve hazır ürünler",
	description: "AgotaSoft ERP çekirdeği, yakında gelecek modüller, bugün kullanılabilen hazır ürünler ve özel yazılım hizmeti.",
	author: "AgotaSoft",
	alternates: buildAlternates("/service"),
	openGraph: { title: "Çözümlerimiz | AgotaSoft ERP, modüller ve hazır ürünler", description: "AgotaSoft ERP çekirdeği, yakında gelecek modüller, bugün kullanılabilen hazır ürünler ve özel yazılım hizmeti.", type: "website", url: "https://agotasoft.com/service" },
	twitter: { card: "summary_large_image", title: "Çözümlerimiz | AgotaSoft ERP, modüller ve hazır ürünler", description: "AgotaSoft ERP çekirdeği, yakında gelecek modüller, bugün kullanılabilen hazır ürünler ve özel yazılım hizmeti." },
};

export default function Page() {
	return <AiBlocks slug="service_ai" />;
}
