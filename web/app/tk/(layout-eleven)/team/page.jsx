
import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import TeamMembers from "@/components/team-page/TeamMembers";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Toparymyz | AgotaSoft",
	description: "AgotaSoft-y döredýän topar: iki esaslandyryjy.",
	author: "AgotaSoft",
	alternates: buildAlternates("/team", "tk"),
	openGraph: {
		title: "Toparymyz | AgotaSoft",
		description: "AgotaSoft-y döredýän topar: iki esaslandyryjy.",
		type: "website",
		url: "https://agotasoft.com/tk/team",
	},
	twitter: {
		card: "summary_large_image",
		title: "Toparymyz | AgotaSoft",
		description: "AgotaSoft-y döredýän topar: iki esaslandyryjy.",
	},
};
function TeamPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.team.title" fallback="Toparymyz" />} subtitle={<CmsText path="pages.team.hero_subtitle" fallback="" />} />
			<TeamMembers />
			<Faq />
		</>
	);
}

export default TeamPage;
