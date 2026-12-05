import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | Tasdiqsiz hech narsa yozmaydigan AI-native ERP",
	description: "AgotaSoft ERPda agentlar bank, e-hujjat, to'lovlarni undirish va oy oxiri ishlarini tayyorlaydi; siz tasdiqlaysiz. Pilot bosqichida, V1 2027-yil martida.",
	author: "AgotaSoft",
	alternates: buildAlternates("/", "uz"),
	openGraph: { title: "AgotaSoft ERP | Tasdiqsiz hech narsa yozmaydigan AI-native ERP", description: "AgotaSoft ERPda agentlar bank, e-hujjat, to'lovlarni undirish va oy oxiri ishlarini tayyorlaydi; siz tasdiqlaysiz. Pilot bosqichida, V1 2027-yil martida.", type: "website", url: "https://agotasoft.com/uz/" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP | Tasdiqsiz hech narsa yozmaydigan AI-native ERP", description: "AgotaSoft ERPda agentlar bank, e-hujjat, to'lovlarni undirish va oy oxiri ishlarini tayyorlaydi; siz tasdiqlaysiz. Pilot bosqichida, V1 2027-yil martida." },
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
