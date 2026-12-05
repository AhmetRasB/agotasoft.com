import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Biz haqimizda | AgotaSoft",
	description: "AgotaSoft — Turkiyadagi kichik va o'rta bizneslar uchun AI-native ERP ishlab chiqayotgan ikki kishilik jamoa. Nima qilamiz, qanday ishlaymiz va bugun ishga tushirilgan mahsulotlarimiz.",
	author: "AgotaSoft",
	alternates: buildAlternates("/about-us", "uz"),
	openGraph: { title: "Biz haqimizda | AgotaSoft", description: "AgotaSoft — Turkiyadagi kichik va o'rta bizneslar uchun AI-native ERP ishlab chiqayotgan ikki kishilik jamoa. Nima qilamiz, qanday ishlaymiz va bugun ishga tushirilgan mahsulotlarimiz.", type: "website", url: "https://agotasoft.com/uz/about-us" },
	twitter: { card: "summary_large_image", title: "Biz haqimizda | AgotaSoft", description: "AgotaSoft — Turkiyadagi kichik va o'rta bizneslar uchun AI-native ERP ishlab chiqayotgan ikki kishilik jamoa. Nima qilamiz, qanday ishlaymiz va bugun ishga tushirilgan mahsulotlarimiz." },
};

export default function Page() {
	return <AiBlocks slug="about_ai" />;
}
