import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft CRM | Ýakynda: ERP bilen şol bir maglumatda müşderiler we satuw",
	description: "Müşderileri, mümkinçilikleri we satuw akymyny ERP-däki kontragent kartasy bilen şol bir maglumatda saklamak üçin taslanýan AgotaSoft CRM. Ýakynda; garaşylýanlaryň sanawy açyk.",
	author: "AgotaSoft",
	alternates: buildAlternates("/crm", "tk"),
	openGraph: { title: "AgotaSoft CRM | Ýakynda: ERP bilen şol bir maglumatda müşderiler we satuw", description: "Müşderileri, mümkinçilikleri we satuw akymyny ERP-däki kontragent kartasy bilen şol bir maglumatda saklamak üçin taslanýan AgotaSoft CRM. Ýakynda; garaşylýanlaryň sanawy açyk.", type: "website", url: "https://agotasoft.com/tk/crm" },
	twitter: { card: "summary_large_image", title: "AgotaSoft CRM | Ýakynda: ERP bilen şol bir maglumatda müşderiler we satuw", description: "Müşderileri, mümkinçilikleri we satuw akymyny ERP-däki kontragent kartasy bilen şol bir maglumatda saklamak üçin taslanýan AgotaSoft CRM. Ýakynda; garaşylýanlaryň sanawy açyk." },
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
