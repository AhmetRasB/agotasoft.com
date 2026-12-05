import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Howpsuzlyk we gizlinlik | AgotaSoft ERP",
	description: "AgotaSoft ERP maglumatlaryňyzy nähili goraýar: tassyklama ýörelgesi, audit žurnaly, rol hukuklary, izolýasiýa. Entek näme edilmedik, ony hem açyk ýazýarys.",
	author: "AgotaSoft",
	alternates: buildAlternates("/guvenlik", "tk"),
	openGraph: { title: "Howpsuzlyk we gizlinlik | AgotaSoft ERP", description: "AgotaSoft ERP maglumatlaryňyzy nähili goraýar: tassyklama ýörelgesi, audit žurnaly, rol hukuklary, izolýasiýa. Entek näme edilmedik, ony hem açyk ýazýarys.", type: "website", url: "https://agotasoft.com/tk/guvenlik" },
	twitter: { card: "summary_large_image", title: "Howpsuzlyk we gizlinlik | AgotaSoft ERP", description: "AgotaSoft ERP maglumatlaryňyzy nähili goraýar: tassyklama ýörelgesi, audit žurnaly, rol hukuklary, izolýasiýa. Entek näme edilmedik, ony hem açyk ýazýarys." },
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
