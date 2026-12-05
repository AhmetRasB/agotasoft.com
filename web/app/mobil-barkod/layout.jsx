import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Mobil Barkod | Yakında: telefonla stok sayımı",
	description: "Telefon kamerasıyla stok sayımı, giriş-çıkış ve transfer. Sayım farkı ERP'de onaya düşer. Yakında; bekleme listesi açık.",
	author: "AgotaSoft",
	alternates: buildAlternates("/mobil-barkod"),
	openGraph: { title: "Mobil Barkod | Yakında: telefonla stok sayımı", description: "Telefon kamerasıyla stok sayımı, giriş-çıkış ve transfer. Sayım farkı ERP'de onaya düşer. Yakında; bekleme listesi açık.", type: "website", url: "https://agotasoft.com/mobil-barkod" },
	twitter: { card: "summary_large_image", title: "Mobil Barkod | Yakında: telefonla stok sayımı", description: "Telefon kamerasıyla stok sayımı, giriş-çıkış ve transfer. Sayım farkı ERP'de onaya düşer. Yakında; bekleme listesi açık." },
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
