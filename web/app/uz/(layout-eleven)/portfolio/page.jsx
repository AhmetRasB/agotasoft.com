import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import dynamic from "next/dynamic";

const PortfolioList = dynamic(() => import("@/components/portfolio/PortfolioList"), {
	ssr: false,
});

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Loyihalarimiz | AgotaSoft",
	description: "Mijozlarimiz uchun qilgan buyurtma asosidagi dasturiy loyihalar.",
	author: "AgotaSoft",
	alternates: buildAlternates("/portfolio", "uz"),
	openGraph: {
		title: "Loyihalarimiz | AgotaSoft",
		description: "Mijozlarimiz uchun qilgan buyurtma asosidagi dasturiy loyihalar.",
		type: "website",
		url: "https://agotasoft.com/uz/portfolio",
	},
	twitter: {
		card: "summary_large_image",
		title: "Loyihalarimiz | AgotaSoft",
		description: "Mijozlarimiz uchun qilgan buyurtma asosidagi dasturiy loyihalar.",
	},
};
function PortfolioPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.portfolio.title" fallback="Loyihalarimiz" />} subtitle={<CmsText path="pages.portfolio.hero_subtitle" fallback="" />} />
			<PortfolioList />
			<Faq />
		</>
	);
}

export default PortfolioPage;
