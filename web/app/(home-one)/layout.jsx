import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "AgotaSoft ERP | Onaysız tek satır yazmayan AI-native ERP",
	description: "AgotaSoft ERP'de ajanlar banka, e-belge, tahsilat ve ay sonu işini hazırlar; siz onaylarsınız. Pilot aşamasında, V1 Mart 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/"),
	openGraph: {
		title: "AgotaSoft ERP: onaysız tek satır yazmayan ERP",
		description: "Ajanlar hazırlar, siz onaylarsınız. Deftere etkisini kaydetmeden önce görürsünüz. Pilot · V1 Mart 2027.",
		type: "website",
		url: "https://agotasoft.com/",
	},
	twitter: {
		card: "summary_large_image",
		title: "AgotaSoft ERP | Onaysız tek satır yazmayan AI-native ERP",
		description: "AgotaSoft ERP'de ajanlar banka, e-belge, tahsilat ve ay sonu işini hazırlar; siz onaylarsınız. Pilot aşamasında, V1 Mart 2027.",
	},
};
function LayoutOne({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default LayoutOne;
