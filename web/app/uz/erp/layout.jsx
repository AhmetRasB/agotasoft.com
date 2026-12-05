import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | AI-native ERP: agentlar tayyorlaydi, siz tasdiqlaysiz",
	description: "Sotuv, ombor, xarid, bank va buxgalteriya bitta tizimda; takrorlanadigan ishlarni agentlar tayyorlaydi. V1 qamrovi, ekranlar va yo'l xaritasi. Pilot · V1 2027-yil mart.",
	author: "AgotaSoft",
	alternates: buildAlternates("/erp", "uz"),
	openGraph: { title: "AgotaSoft ERP | AI-native ERP: agentlar tayyorlaydi, siz tasdiqlaysiz", description: "Sotuv, ombor, xarid, bank va buxgalteriya bitta tizimda; takrorlanadigan ishlarni agentlar tayyorlaydi. V1 qamrovi, ekranlar va yo'l xaritasi. Pilot · V1 2027-yil mart.", type: "website", url: "https://agotasoft.com/uz/erp" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP | AI-native ERP: agentlar tayyorlaydi, siz tasdiqlaysiz", description: "Sotuv, ombor, xarid, bank va buxgalteriya bitta tizimda; takrorlanadigan ishlarni agentlar tayyorlaydi. V1 qamrovi, ekranlar va yo'l xaritasi. Pilot · V1 2027-yil mart." },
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
