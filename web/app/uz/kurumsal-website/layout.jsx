import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Korporativ sayt | Boshqaruv paneli bor, ko'p tilli korporativ sayt",
	description: "Maxsus dizayn, boshqaruv paneli, ko'p tilli tuzilma va qidiruv tizimlari uchun asoslar bilan korporativ veb-sayt. Taklif olish uchun yozing.",
	author: "AgotaSoft",
	alternates: buildAlternates("/kurumsal-website", "uz"),
	openGraph: { title: "Korporativ sayt | Boshqaruv paneli bor, ko'p tilli korporativ sayt", description: "Maxsus dizayn, boshqaruv paneli, ko'p tilli tuzilma va qidiruv tizimlari uchun asoslar bilan korporativ veb-sayt. Taklif olish uchun yozing.", type: "website", url: "https://agotasoft.com/uz/kurumsal-website" },
	twitter: { card: "summary_large_image", title: "Korporativ sayt | Boshqaruv paneli bor, ko'p tilli korporativ sayt", description: "Maxsus dizayn, boshqaruv paneli, ko'p tilli tuzilma va qidiruv tizimlari uchun asoslar bilan korporativ veb-sayt. Taklif olish uchun yozing." },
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
