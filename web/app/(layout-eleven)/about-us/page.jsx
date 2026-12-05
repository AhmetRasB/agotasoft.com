import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Hakkımızda | AgotaSoft",
	description: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiren iki kişilik bir ekip. Ne yaptığımız, nasıl çalıştığımız ve bugün yayında olan ürünlerimiz.",
	author: "AgotaSoft",
	alternates: buildAlternates("/about-us"),
	openGraph: { title: "Hakkımızda | AgotaSoft", description: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiren iki kişilik bir ekip. Ne yaptığımız, nasıl çalıştığımız ve bugün yayında olan ürünlerimiz.", type: "website", url: "https://agotasoft.com/about-us" },
	twitter: { card: "summary_large_image", title: "Hakkımızda | AgotaSoft", description: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiren iki kişilik bir ekip. Ne yaptığımız, nasıl çalıştığımız ve bugün yayında olan ürünlerimiz." },
};

export default function Page() {
	return <AiBlocks slug="about_ai" />;
}
