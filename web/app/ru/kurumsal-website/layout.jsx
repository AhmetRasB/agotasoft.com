import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Корпоративный сайт | С панелью управления, многоязычный",
	description: "Корпоративный сайт с индивидуальным дизайном, панелью управления, многоязычностью и основами SEO. Напишите нам за предложением.",
	author: "AgotaSoft",
	alternates: buildAlternates("/kurumsal-website", "ru"),
	openGraph: { title: "Корпоративный сайт | С панелью управления, многоязычный", description: "Корпоративный сайт с индивидуальным дизайном, панелью управления, многоязычностью и основами SEO. Напишите нам за предложением.", type: "website", url: "https://agotasoft.com/ru/kurumsal-website" },
	twitter: { card: "summary_large_image", title: "Корпоративный сайт | С панелью управления, многоязычный", description: "Корпоративный сайт с индивидуальным дизайном, панелью управления, многоязычностью и основами SEO. Напишите нам за предложением." },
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
