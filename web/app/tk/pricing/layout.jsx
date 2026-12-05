import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Bahalar | AgotaSoft",
	description: "Elýeterli önümleriň başlangyç bahalary we AgotaSoft ERP, CRM, LMS üçin garaşma sanawy. Onlaýn töleg kabul edilmeýär, biz bilen habarlaşyň.",
	author: "AgotaSoft",
	alternates: buildAlternates("/pricing", "tk"),
	openGraph: { title: "Bahalar | AgotaSoft", description: "Elýeterli önümleriň başlangyç bahalary we AgotaSoft ERP, CRM, LMS üçin garaşma sanawy. Onlaýn töleg kabul edilmeýär, biz bilen habarlaşyň.", type: "website", url: "https://agotasoft.com/tk/pricing" },
	twitter: { card: "summary_large_image", title: "Bahalar | AgotaSoft", description: "Elýeterli önümleriň başlangyç bahalary we AgotaSoft ERP, CRM, LMS üçin garaşma sanawy. Onlaýn töleg kabul edilmeýär, biz bilen habarlaşyň." },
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
