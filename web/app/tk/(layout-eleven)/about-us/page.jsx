import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Biz barada | AgotaSoft",
	description: "AgotaSoft Türkiýäniň kiçi we orta kärhanalary üçin AI esasly ERP işläp düzýän iki adamlyk topar. Näme edýändigimiz, nähili işleýändigimiz we häzir elýeterli önümlerimiz.",
	author: "AgotaSoft",
	alternates: buildAlternates("/about-us", "tk"),
	openGraph: { title: "Biz barada | AgotaSoft", description: "AgotaSoft Türkiýäniň kiçi we orta kärhanalary üçin AI esasly ERP işläp düzýän iki adamlyk topar. Näme edýändigimiz, nähili işleýändigimiz we häzir elýeterli önümlerimiz.", type: "website", url: "https://agotasoft.com/tk/about-us" },
	twitter: { card: "summary_large_image", title: "Biz barada | AgotaSoft", description: "AgotaSoft Türkiýäniň kiçi we orta kärhanalary üçin AI esasly ERP işläp düzýän iki adamlyk topar. Näme edýändigimiz, nähili işleýändigimiz we häzir elýeterli önümlerimiz." },
};

export default function Page() {
	return <AiBlocks slug="about_ai" />;
}
