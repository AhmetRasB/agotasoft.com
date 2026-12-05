import AiBlocks from "@/components/ai/AiBlocks";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Решения | AgotaSoft ERP, модули и готовые продукты",
	description: "Ядро AgotaSoft ERP, будущие модули, готовые продукты, доступные уже сегодня, и заказная разработка.",
	author: "AgotaSoft",
	alternates: buildAlternates("/service", "ru"),
	openGraph: { title: "Решения | AgotaSoft ERP, модули и готовые продукты", description: "Ядро AgotaSoft ERP, будущие модули, готовые продукты, доступные уже сегодня, и заказная разработка.", type: "website", url: "https://agotasoft.com/ru/service" },
	twitter: { card: "summary_large_image", title: "Решения | AgotaSoft ERP, модули и готовые продукты", description: "Ядро AgotaSoft ERP, будущие модули, готовые продукты, доступные уже сегодня, и заказная разработка." },
};

export default function Page() {
	return <AiBlocks slug="service_ai" />;
}
