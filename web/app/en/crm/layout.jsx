import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft CRM | Coming soon: customers and sales on ERP data",
	description: "AgotaSoft CRM is designed to keep customers, opportunities and the sales pipeline on the same data as the ERP. Coming soon; waiting list open.",
	author: "AgotaSoft",
	alternates: buildAlternates("/crm", "en"),
	openGraph: { title: "AgotaSoft CRM | Coming soon: customers and sales on ERP data", description: "AgotaSoft CRM is designed to keep customers, opportunities and the sales pipeline on the same data as the ERP. Coming soon; waiting list open.", type: "website", url: "https://agotasoft.com/en/crm" },
	twitter: { card: "summary_large_image", title: "AgotaSoft CRM | Coming soon: customers and sales on ERP data", description: "AgotaSoft CRM is designed to keep customers, opportunities and the sales pipeline on the same data as the ERP. Coming soon; waiting list open." },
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
