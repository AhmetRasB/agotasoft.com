
import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import TeamMembers from "@/components/team-page/TeamMembers";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	alternates: buildAlternates("/team"),
	title: "Ekibimiz | AgotaSoft",
	description: "AgotaSoft'u geliştiren ekip: iki kurucu ortak.",
};
function TeamPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.team.title" fallback="Ekibimiz" />} subtitle={<CmsText path="pages.team.hero_subtitle" fallback="" />} />
			<TeamMembers />
			<Faq />
		</>
	);
}

export default TeamPage;
