import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft CRM | Yakında: ERP ile aynı veride müşteri ve satış",
	description: "Müşteri, fırsat ve satış hattını ERP'deki cari kartla aynı veride tutmak için tasarlanan AgotaSoft CRM. Yakında; bekleme listesi açık.",
	author: "AgotaSoft",
	alternates: buildAlternates("/crm"),
	openGraph: { title: "AgotaSoft CRM | Yakında: ERP ile aynı veride müşteri ve satış", description: "Müşteri, fırsat ve satış hattını ERP'deki cari kartla aynı veride tutmak için tasarlanan AgotaSoft CRM. Yakında; bekleme listesi açık.", type: "website", url: "https://agotasoft.com/crm" },
	twitter: { card: "summary_large_image", title: "AgotaSoft CRM | Yakında: ERP ile aynı veride müşteri ve satış", description: "Müşteri, fırsat ve satış hattını ERP'deki cari kartla aynı veride tutmak için tasarlanan AgotaSoft CRM. Yakında; bekleme listesi açık." },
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
