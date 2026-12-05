import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft LMS | Yakında: kurumsal eğitim ve sınav",
	description: "Ders, sınav, eğitim planı ve ilerleme raporlarını bir araya getirecek AgotaSoft LMS. Yakında; bekleme listesi açık.",
	author: "AgotaSoft",
	alternates: buildAlternates("/lms"),
	openGraph: { title: "AgotaSoft LMS | Yakında: kurumsal eğitim ve sınav", description: "Ders, sınav, eğitim planı ve ilerleme raporlarını bir araya getirecek AgotaSoft LMS. Yakında; bekleme listesi açık.", type: "website", url: "https://agotasoft.com/lms" },
	twitter: { card: "summary_large_image", title: "AgotaSoft LMS | Yakında: kurumsal eğitim ve sınav", description: "Ders, sınav, eğitim planı ve ilerleme raporlarını bir araya getirecek AgotaSoft LMS. Yakında; bekleme listesi açık." },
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
