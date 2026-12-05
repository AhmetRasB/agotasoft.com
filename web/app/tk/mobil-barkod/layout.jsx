import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Mobil ştrih-kod ulgamy | Ýakynda: telefon bilen inwentarizasiýa",
	description: "Telefonyň kamerasy bilen inwentarizasiýa, kabul etmek, iberiş we geçirim. Inwentarizasiýa tapawudy ERP-de tassyklama düşýär. Ýakynda; garaşylýanlaryň sanawy açyk.",
	author: "AgotaSoft",
	alternates: buildAlternates("/mobil-barkod", "tk"),
	openGraph: { title: "Mobil ştrih-kod ulgamy | Ýakynda: telefon bilen inwentarizasiýa", description: "Telefonyň kamerasy bilen inwentarizasiýa, kabul etmek, iberiş we geçirim. Inwentarizasiýa tapawudy ERP-de tassyklama düşýär. Ýakynda; garaşylýanlaryň sanawy açyk.", type: "website", url: "https://agotasoft.com/tk/mobil-barkod" },
	twitter: { card: "summary_large_image", title: "Mobil ştrih-kod ulgamy | Ýakynda: telefon bilen inwentarizasiýa", description: "Telefonyň kamerasy bilen inwentarizasiýa, kabul etmek, iberiş we geçirim. Inwentarizasiýa tapawudy ERP-de tassyklama düşýär. Ýakynda; garaşylýanlaryň sanawy açyk." },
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
