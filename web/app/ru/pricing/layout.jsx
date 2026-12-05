import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Цены | AgotaSoft",
	description: "Стартовые цены работающих продуктов и список ожидания для AgotaSoft ERP, CRM и LMS. Онлайн-оплата не принимается, свяжитесь с нами.",
	author: "AgotaSoft",
	alternates: buildAlternates("/pricing", "ru"),
	openGraph: { title: "Цены | AgotaSoft", description: "Стартовые цены работающих продуктов и список ожидания для AgotaSoft ERP, CRM и LMS. Онлайн-оплата не принимается, свяжитесь с нами.", type: "website", url: "https://agotasoft.com/ru/pricing" },
	twitter: { card: "summary_large_image", title: "Цены | AgotaSoft", description: "Стартовые цены работающих продуктов и список ожидания для AgotaSoft ERP, CRM и LMS. Онлайн-оплата не принимается, свяжитесь с нами." },
};

function PricingLayout({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default PricingLayout;
