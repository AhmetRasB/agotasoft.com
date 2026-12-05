import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Мобильный штрихкод | Скоро: инвентаризация с телефона",
	description: "Инвентаризация, приёмка, отгрузка и перемещения камерой телефона. Расхождения идут в ERP на подтверждение. Скоро; лист ожидания открыт.",
	author: "AgotaSoft",
	alternates: buildAlternates("/mobil-barkod", "ru"),
	openGraph: { title: "Мобильный штрихкод | Скоро: инвентаризация с телефона", description: "Инвентаризация, приёмка, отгрузка и перемещения камерой телефона. Расхождения идут в ERP на подтверждение. Скоро; лист ожидания открыт.", type: "website", url: "https://agotasoft.com/ru/mobil-barkod" },
	twitter: { card: "summary_large_image", title: "Мобильный штрихкод | Скоро: инвентаризация с телефона", description: "Инвентаризация, приёмка, отгрузка и перемещения камерой телефона. Расхождения идут в ERP на подтверждение. Скоро; лист ожидания открыт." },
};

function PageLayout({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default PageLayout;
