import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Güvenlik ve KVKK | AgotaSoft ERP",
	description: "Onay ilkesi, değiştirilemeyen denetim kaydı, rol izinleri ve şirketler arası veri izolasyonu. Neyi henüz yapmadığımızı da yazıyoruz.",
	author: "AgotaSoft",
	alternates: buildAlternates("/guvenlik", "tr", { onlyLocales: ["tr", "en"] }),
	openGraph: { title: "Güvenlik ve KVKK | AgotaSoft ERP", description: "Onay ilkesi, değiştirilemeyen denetim kaydı, rol izinleri ve şirketler arası veri izolasyonu. Neyi henüz yapmadığımızı da yazıyoruz.", type: "website", url: "https://agotasoft.com/guvenlik" },
	twitter: { card: "summary_large_image", title: "Güvenlik ve KVKK | AgotaSoft ERP", description: "Onay ilkesi, değiştirilemeyen denetim kaydı, rol izinleri ve şirketler arası veri izolasyonu. Neyi henüz yapmadığımızı da yazıyoruz." },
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
