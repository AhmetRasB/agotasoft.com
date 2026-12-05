import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import dynamic from "next/dynamic";

const PortfolioList = dynamic(() => import("@/components/portfolio/PortfolioList"), {
	ssr: false,
});

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Наши проекты | AgotaSoft",
	description: "Проекты заказной разработки для наших клиентов.",
	author: "AgotaSoft",
	alternates: buildAlternates("/portfolio", "ru"),
	openGraph: {
		title: "Наши проекты | AgotaSoft",
		description: "Проекты заказной разработки для наших клиентов.",
		type: "website",
		url: "https://agotasoft.com/ru/portfolio",
	},
	twitter: {
		card: "summary_large_image",
		title: "Наши проекты | AgotaSoft",
		description: "Проекты заказной разработки для наших клиентов.",
	},
};
function PortfolioPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.portfolio.title" fallback="Наши проекты" />} subtitle={<CmsText path="pages.portfolio.hero_subtitle" fallback="" />} />
			<PortfolioList />
			<Faq />
		</>
	);
}

export default PortfolioPage;
