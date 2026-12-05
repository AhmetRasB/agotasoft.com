import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Mobil Barkod | Tez orada: telefon bilan inventarizatsiya",
	description: "Telefon kamerasi bilan inventarizatsiya, kirim-chiqim va ko'chirish. Inventarizatsiya farqi ERPda tasdiqlashga tushadi. Tez orada; kutish ro'yxati ochiq.",
	author: "AgotaSoft",
	alternates: buildAlternates("/mobil-barkod", "uz"),
	openGraph: { title: "Mobil Barkod | Tez orada: telefon bilan inventarizatsiya", description: "Telefon kamerasi bilan inventarizatsiya, kirim-chiqim va ko'chirish. Inventarizatsiya farqi ERPda tasdiqlashga tushadi. Tez orada; kutish ro'yxati ochiq.", type: "website", url: "https://agotasoft.com/uz/mobil-barkod" },
	twitter: { card: "summary_large_image", title: "Mobil Barkod | Tez orada: telefon bilan inventarizatsiya", description: "Telefon kamerasi bilan inventarizatsiya, kirim-chiqim va ko'chirish. Inventarizatsiya farqi ERPda tasdiqlashga tushadi. Tez orada; kutish ro'yxati ochiq." },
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
