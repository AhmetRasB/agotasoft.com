import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Fiyatlandırma | AgotaSoft",
	description: "Yayındaki hazır ürünlerin başlangıç fiyatları; AgotaSoft ERP, CRM ve LMS için bekleme listesi. Online ödeme alınmaz, bizimle iletişime geçin.",
	author: "AgotaSoft",
	alternates: buildAlternates("/pricing"),
	openGraph: { title: "Fiyatlandırma | AgotaSoft", description: "Yayındaki hazır ürünlerin başlangıç fiyatları; AgotaSoft ERP, CRM ve LMS için bekleme listesi. Online ödeme alınmaz, bizimle iletişime geçin.", type: "website", url: "https://agotasoft.com/pricing" },
	twitter: { card: "summary_large_image", title: "Fiyatlandırma | AgotaSoft", description: "Yayındaki hazır ürünlerin başlangıç fiyatları; AgotaSoft ERP, CRM ve LMS için bekleme listesi. Online ödeme alınmaz, bizimle iletişime geçin." },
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
