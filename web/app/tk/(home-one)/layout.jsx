import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | Tassyklamasyz hiç zat ýazmaýan AI esasly ERP",
	description: "AgotaSoft ERP-de agentler bank, e-resminama, töleg ýygnamak we aý ahyry işlerini taýýarlaýar; siz tassyklaýarsyňyz. Pilot tapgyrynda, V1 Mart 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/", "tk"),
	openGraph: { title: "AgotaSoft ERP | Tassyklamasyz hiç zat ýazmaýan AI esasly ERP", description: "AgotaSoft ERP-de agentler bank, e-resminama, töleg ýygnamak we aý ahyry işlerini taýýarlaýar; siz tassyklaýarsyňyz. Pilot tapgyrynda, V1 Mart 2027.", type: "website", url: "https://agotasoft.com/tk/" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP | Tassyklamasyz hiç zat ýazmaýan AI esasly ERP", description: "AgotaSoft ERP-de agentler bank, e-resminama, töleg ýygnamak we aý ahyry işlerini taýýarlaýar; siz tassyklaýarsyňyz. Pilot tapgyrynda, V1 Mart 2027." },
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
