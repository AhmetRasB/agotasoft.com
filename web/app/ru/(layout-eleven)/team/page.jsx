
import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import TeamMembers from "@/components/team-page/TeamMembers";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Наша команда | AgotaSoft",
	description: "Команда, которая делает AgotaSoft: два сооснователя.",
	author: "AgotaSoft",
	alternates: buildAlternates("/team", "ru"),
	openGraph: {
		title: "Наша команда | AgotaSoft",
		description: "Команда, которая делает AgotaSoft: два сооснователя.",
		type: "website",
		url: "https://agotasoft.com/ru/team",
	},
	twitter: {
		card: "summary_large_image",
		title: "Наша команда | AgotaSoft",
		description: "Команда, которая делает AgotaSoft: два сооснователя.",
	},
};
function TeamPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.team.title" fallback="Наша команда" />} subtitle={<CmsText path="pages.team.hero_subtitle" fallback="" />} />
			<TeamMembers />
			<Faq />
		</>
	);
}

export default TeamPage;
