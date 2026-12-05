import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import dynamic from "next/dynamic";

const PortfolioList = dynamic(() => import("@/components/portfolio/PortfolioList"), {
	ssr: false,
});

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Projects | AgotaSoft",
	description: "Custom software projects we built for our clients.",
	author: "AgotaSoft",
	alternates: buildAlternates("/portfolio", "en"),
	openGraph: {
		title: "Projects | AgotaSoft",
		description: "Custom software projects we built for our clients.",
		type: "website",
		url: "https://agotasoft.com/en/portfolio",
	},
	twitter: {
		card: "summary_large_image",
		title: "Projects | AgotaSoft",
		description: "Custom software projects we built for our clients.",
	},
};
function PortfolioPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.portfolio.title" fallback="Case Studies" />} subtitle={<CmsText path="pages.portfolio.hero_subtitle" fallback="" />} />
			<PortfolioList />
			<Faq />
		</>
	);
}

export default PortfolioPage;
