import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Pricing | AgotaSoft",
	description: "Starting prices of our live products, and the waiting list for AgotaSoft ERP, CRM and LMS. No online payments: contact us.",
	author: "AgotaSoft",
	alternates: buildAlternates("/pricing", "en"),
	openGraph: { title: "Pricing | AgotaSoft", description: "Starting prices of our live products, and the waiting list for AgotaSoft ERP, CRM and LMS. No online payments: contact us.", type: "website", url: "https://agotasoft.com/en/pricing" },
	twitter: { card: "summary_large_image", title: "Pricing | AgotaSoft", description: "Starting prices of our live products, and the waiting list for AgotaSoft ERP, CRM and LMS. No online payments: contact us." },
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
