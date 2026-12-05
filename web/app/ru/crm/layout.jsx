import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft CRM | Скоро: клиенты и продажи на данных ERP",
	description: "AgotaSoft CRM проектируется, чтобы вести клиентов, сделки и воронку на данных контрагентов ERP. Скоро; лист ожидания открыт.",
	author: "AgotaSoft",
	alternates: buildAlternates("/crm", "ru"),
	openGraph: { title: "AgotaSoft CRM | Скоро: клиенты и продажи на данных ERP", description: "AgotaSoft CRM проектируется, чтобы вести клиентов, сделки и воронку на данных контрагентов ERP. Скоро; лист ожидания открыт.", type: "website", url: "https://agotasoft.com/ru/crm" },
	twitter: { card: "summary_large_image", title: "AgotaSoft CRM | Скоро: клиенты и продажи на данных ERP", description: "AgotaSoft CRM проектируется, чтобы вести клиентов, сделки и воронку на данных контрагентов ERP. Скоро; лист ожидания открыт." },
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
