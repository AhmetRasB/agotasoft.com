import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | AI-native ERP: ajanlar hazırlar, siz onaylarsınız",
	description: "Satış, stok, alış, banka ve muhasebe tek sistemde; tekrarlayan işi ajanlar hazırlar. V1 kapsamı, ekranlar ve yol haritası. Pilot · V1 Mart 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/erp"),
	openGraph: {
		title: "AgotaSoft ERP | AI-native ERP",
		description: "Ajanlar hazırlar, siz onaylarsınız. V1 kapsamı, ekranlar ve yol haritası.",
		type: "website",
		url: "https://agotasoft.com/erp",
	},
	twitter: {
		card: "summary_large_image",
		title: "AgotaSoft ERP | AI-native ERP: ajanlar hazırlar, siz onaylarsınız",
		description: "Satış, stok, alış, banka ve muhasebe tek sistemde; tekrarlayan işi ajanlar hazırlar. V1 kapsamı, ekranlar ve yol haritası. Pilot · V1 Mart 2027.",
	},
};

function ERPLayout({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default ERPLayout;
