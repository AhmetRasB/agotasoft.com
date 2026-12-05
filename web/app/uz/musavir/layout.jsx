import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Maslahatchilar uchun AgotaSoft ERP | Mijozingizning oyi sizga tayyor",
	description: "Yopish ro'yxati, oldindan tekshiruv, maslahatchi izohlari va eksport. AgotaSoft ERP moliyaviy maslahatchilar piloti, V1 2027-yil martida.",
	author: "AgotaSoft",
	alternates: buildAlternates("/musavir", "uz"),
	openGraph: { title: "Maslahatchilar uchun AgotaSoft ERP | Mijozingizning oyi sizga tayyor", description: "Yopish ro'yxati, oldindan tekshiruv, maslahatchi izohlari va eksport. AgotaSoft ERP moliyaviy maslahatchilar piloti, V1 2027-yil martida.", type: "website", url: "https://agotasoft.com/uz/musavir" },
	twitter: { card: "summary_large_image", title: "Maslahatchilar uchun AgotaSoft ERP | Mijozingizning oyi sizga tayyor", description: "Yopish ro'yxati, oldindan tekshiruv, maslahatchi izohlari va eksport. AgotaSoft ERP moliyaviy maslahatchilar piloti, V1 2027-yil martida." },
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
