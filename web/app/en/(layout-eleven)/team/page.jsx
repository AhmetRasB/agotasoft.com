
import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import TeamMembers from "@/components/team-page/TeamMembers";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Our Team | AgotaSoft",
	description: "The team building AgotaSoft: two co-founders.",
	author: "AgotaSoft",
	alternates: buildAlternates("/team", "en"),
	openGraph: {
		title: "Our Team | AgotaSoft",
		description: "The team building AgotaSoft: two co-founders.",
		type: "website",
		url: "https://agotasoft.com/en/team",
	},
	twitter: {
		card: "summary_large_image",
		title: "Our Team | AgotaSoft",
		description: "The team building AgotaSoft: two co-founders.",
	},
};
function TeamPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.team.title" fallback="Our Team" />} subtitle={<CmsText path="pages.team.hero_subtitle" fallback="" />} />
			<TeamMembers />
			<Faq />
		</>
	);
}

export default TeamPage;
