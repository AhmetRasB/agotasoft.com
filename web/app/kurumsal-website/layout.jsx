import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Kurumsal Website | Yönetim panelli, çok dilli kurumsal site",
	description: "Size özel tasarım, yönetim paneli, çok dilli yapı ve arama motoru temelleriyle kurumsal web sitesi. Teklif için yazın.",
	author: "AgotaSoft",
	alternates: buildAlternates("/kurumsal-website"),
	openGraph: { title: "Kurumsal Website | Yönetim panelli, çok dilli kurumsal site", description: "Size özel tasarım, yönetim paneli, çok dilli yapı ve arama motoru temelleriyle kurumsal web sitesi. Teklif için yazın.", type: "website", url: "https://agotasoft.com/kurumsal-website" },
	twitter: { card: "summary_large_image", title: "Kurumsal Website | Yönetim panelli, çok dilli kurumsal site", description: "Size özel tasarım, yönetim paneli, çok dilli yapı ve arama motoru temelleriyle kurumsal web sitesi. Teklif için yazın." },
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
