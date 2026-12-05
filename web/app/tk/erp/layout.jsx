import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | AI esasly ERP: agentler taýýarlaýar, siz tassyklaýarsyňyz",
	description: "Satuw, ätiýaçlyk, satyn alyş, bank we buhgalteriýa bir ulgamda; gaýtalanýan işleri agentler taýýarlaýar. V1-iň çägi, ekranlar we ýol kartasy. Pilot · V1 Mart 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/erp", "tk"),
	openGraph: { title: "AgotaSoft ERP | AI esasly ERP: agentler taýýarlaýar, siz tassyklaýarsyňyz", description: "Satuw, ätiýaçlyk, satyn alyş, bank we buhgalteriýa bir ulgamda; gaýtalanýan işleri agentler taýýarlaýar. V1-iň çägi, ekranlar we ýol kartasy. Pilot · V1 Mart 2027.", type: "website", url: "https://agotasoft.com/tk/erp" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP | AI esasly ERP: agentler taýýarlaýar, siz tassyklaýarsyňyz", description: "Satuw, ätiýaçlyk, satyn alyş, bank we buhgalteriýa bir ulgamda; gaýtalanýan işleri agentler taýýarlaýar. V1-iň çägi, ekranlar we ýol kartasy. Pilot · V1 Mart 2027." },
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
