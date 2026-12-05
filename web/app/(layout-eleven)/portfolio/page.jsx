import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import dynamic from "next/dynamic";
import { buildAlternates } from "@/lib/i18n/config";

const PortfolioList = dynamic(() => import("@/components/portfolio/PortfolioList"), {
	ssr: false,
});

export const metadata = {
	alternates: buildAlternates("/portfolio"),
	title: "Referanslar | AgotaSoft",
	description: "Müşterilerimiz için geliştirdiğimiz özel yazılım projeleri.",
};
function PortfolioPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.portfolio.title" fallback="Referanslar" />} subtitle={<CmsText path="pages.portfolio.hero_subtitle" fallback="" />} />
			<PortfolioList />
			<Faq />
		</>
	);
}

export default PortfolioPage;
