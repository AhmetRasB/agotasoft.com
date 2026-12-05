import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Xavfsizlik va KVKK | AgotaSoft ERP: ishonch dizayndan",
	description: "AgotaSoft ERP ma'lumotlaringizni qanday himoya qiladi: tasdiqsiz yozuv yo'q, audit jurnali, rol ruxsatlari, izolyatsiya va hali qilinmagan ishlar ochiq.",
	author: "AgotaSoft",
	alternates: buildAlternates("/guvenlik", "uz"),
	openGraph: { title: "Xavfsizlik va KVKK | AgotaSoft ERP: ishonch dizayndan", description: "AgotaSoft ERP ma'lumotlaringizni qanday himoya qiladi: tasdiqsiz yozuv yo'q, audit jurnali, rol ruxsatlari, izolyatsiya va hali qilinmagan ishlar ochiq.", type: "website", url: "https://agotasoft.com/uz/guvenlik" },
	twitter: { card: "summary_large_image", title: "Xavfsizlik va KVKK | AgotaSoft ERP: ishonch dizayndan", description: "AgotaSoft ERP ma'lumotlaringizni qanday himoya qiladi: tasdiqsiz yozuv yo'q, audit jurnali, rol ruxsatlari, izolyatsiya va hali qilinmagan ishlar ochiq." },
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
