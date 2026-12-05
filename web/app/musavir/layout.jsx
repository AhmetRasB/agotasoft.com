import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Müşavirler için AgotaSoft ERP | Mükellefin ayı size hazır gelsin",
	description: "Kapanış listesi, ön kontrol, müşavir notları ve dışa aktarım. AgotaSoft ERP müşavir pilotu, V1 Mart 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/musavir", "tr", { onlyLocales: ["tr", "en"] }),
	openGraph: { title: "Müşavirler için AgotaSoft ERP | Mükellefin ayı size hazır gelsin", description: "Kapanış listesi, ön kontrol, müşavir notları ve dışa aktarım. AgotaSoft ERP müşavir pilotu, V1 Mart 2027.", type: "website", url: "https://agotasoft.com/musavir" },
	twitter: { card: "summary_large_image", title: "Müşavirler için AgotaSoft ERP | Mükellefin ayı size hazır gelsin", description: "Kapanış listesi, ön kontrol, müşavir notları ve dışa aktarım. AgotaSoft ERP müşavir pilotu, V1 Mart 2027." },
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
