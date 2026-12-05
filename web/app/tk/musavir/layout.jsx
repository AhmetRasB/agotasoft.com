import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Maliýe maslahatçylary üçin AgotaSoft ERP | Müşderiňiziň aýy taýýar",
	description: "Ýapyş sanawy, deslapky barlag, maslahatçynyň bellikleri we eksport. AgotaSoft ERP maslahatçy pilody, V1 Mart 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/musavir", "tk"),
	openGraph: { title: "Maliýe maslahatçylary üçin AgotaSoft ERP | Müşderiňiziň aýy taýýar", description: "Ýapyş sanawy, deslapky barlag, maslahatçynyň bellikleri we eksport. AgotaSoft ERP maslahatçy pilody, V1 Mart 2027.", type: "website", url: "https://agotasoft.com/tk/musavir" },
	twitter: { card: "summary_large_image", title: "Maliýe maslahatçylary üçin AgotaSoft ERP | Müşderiňiziň aýy taýýar", description: "Ýapyş sanawy, deslapky barlag, maslahatçynyň bellikleri we eksport. AgotaSoft ERP maslahatçy pilody, V1 Mart 2027." },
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
