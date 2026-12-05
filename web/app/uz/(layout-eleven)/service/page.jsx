import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Yechimlarimiz | AgotaSoft ERP, modullar va tayyor mahsulotlar",
	description: "AgotaSoft ERP yadrosi, tez orada chiqadigan modullar, bugun foydalanish mumkin bo'lgan tayyor mahsulotlar va buyurtma asosida dasturiy ta'minot xizmati.",
	author: "AgotaSoft",
	alternates: buildAlternates("/service", "uz"),
	openGraph: { title: "Yechimlarimiz | AgotaSoft ERP, modullar va tayyor mahsulotlar", description: "AgotaSoft ERP yadrosi, tez orada chiqadigan modullar, bugun foydalanish mumkin bo'lgan tayyor mahsulotlar va buyurtma asosida dasturiy ta'minot xizmati.", type: "website", url: "https://agotasoft.com/uz/service" },
	twitter: { card: "summary_large_image", title: "Yechimlarimiz | AgotaSoft ERP, modullar va tayyor mahsulotlar", description: "AgotaSoft ERP yadrosi, tez orada chiqadigan modullar, bugun foydalanish mumkin bo'lgan tayyor mahsulotlar va buyurtma asosida dasturiy ta'minot xizmati." },
};

export default function Page() {
	return <AiBlocks slug="service_ai" />;
}
