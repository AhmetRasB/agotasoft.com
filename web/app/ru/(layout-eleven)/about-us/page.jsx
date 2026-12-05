import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "О нас | AgotaSoft",
	description: "AgotaSoft — команда из двух человек, которая разрабатывает AI-native ERP для бизнеса в Турции. Что мы делаем, как работаем и что доступно сегодня.",
	author: "AgotaSoft",
	alternates: buildAlternates("/about-us", "ru"),
	openGraph: { title: "О нас | AgotaSoft", description: "AgotaSoft — команда из двух человек, которая разрабатывает AI-native ERP для бизнеса в Турции. Что мы делаем, как работаем и что доступно сегодня.", type: "website", url: "https://agotasoft.com/ru/about-us" },
	twitter: { card: "summary_large_image", title: "О нас | AgotaSoft", description: "AgotaSoft — команда из двух человек, которая разрабатывает AI-native ERP для бизнеса в Турции. Что мы делаем, как работаем и что доступно сегодня." },
};

export default function Page() {
	return <AiBlocks slug="about_ai" />;
}
