import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft CRM | Tez orada: ERP bilan bir xil ma'lumotlarda mijozlar va sotuv",
	description: "Mijozlar, imkoniyatlar va sotuv voronkasini ERPdagi kontragent kartochkasi bilan bir xil ma'lumotlarda saqlash uchun loyihalanayotgan AgotaSoft CRM. Tez orada; kutish ro'yxati ochiq.",
	author: "AgotaSoft",
	alternates: buildAlternates("/crm", "uz"),
	openGraph: { title: "AgotaSoft CRM | Tez orada: ERP bilan bir xil ma'lumotlarda mijozlar va sotuv", description: "Mijozlar, imkoniyatlar va sotuv voronkasini ERPdagi kontragent kartochkasi bilan bir xil ma'lumotlarda saqlash uchun loyihalanayotgan AgotaSoft CRM. Tez orada; kutish ro'yxati ochiq.", type: "website", url: "https://agotasoft.com/uz/crm" },
	twitter: { card: "summary_large_image", title: "AgotaSoft CRM | Tez orada: ERP bilan bir xil ma'lumotlarda mijozlar va sotuv", description: "Mijozlar, imkoniyatlar va sotuv voronkasini ERPdagi kontragent kartochkasi bilan bir xil ma'lumotlarda saqlash uchun loyihalanayotgan AgotaSoft CRM. Tez orada; kutish ro'yxati ochiq." },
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
