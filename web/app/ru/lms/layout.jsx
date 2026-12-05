import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft LMS | Скоро: корпоративное обучение и тесты",
	description: "AgotaSoft LMS объединит курсы, тесты, план обучения и отчёты о прогрессе. Скоро; лист ожидания открыт.",
	author: "AgotaSoft",
	alternates: buildAlternates("/lms", "ru"),
	openGraph: { title: "AgotaSoft LMS | Скоро: корпоративное обучение и тесты", description: "AgotaSoft LMS объединит курсы, тесты, план обучения и отчёты о прогрессе. Скоро; лист ожидания открыт.", type: "website", url: "https://agotasoft.com/ru/lms" },
	twitter: { card: "summary_large_image", title: "AgotaSoft LMS | Скоро: корпоративное обучение и тесты", description: "AgotaSoft LMS объединит курсы, тесты, план обучения и отчёты о прогрессе. Скоро; лист ожидания открыт." },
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
