
import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import Faq from "@/components/home/home-five/faq";
import TeamMembers from "@/components/team-page/TeamMembers";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Jamoamiz | AgotaSoft",
	description: "AgotaSoft'ni yaratayotgan jamoa: ikki hammuassis.",
	author: "AgotaSoft",
	alternates: buildAlternates("/team", "uz"),
	openGraph: {
		title: "Jamoamiz | AgotaSoft",
		description: "AgotaSoft'ni yaratayotgan jamoa: ikki hammuassis.",
		type: "website",
		url: "https://agotasoft.com/uz/team",
	},
	twitter: {
		card: "summary_large_image",
		title: "Jamoamiz | AgotaSoft",
		description: "AgotaSoft'ni yaratayotgan jamoa: ikki hammuassis.",
	},
};
function TeamPage() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.team.title" fallback="Jamoamiz" />} subtitle={<CmsText path="pages.team.hero_subtitle" fallback="" />} />
			<TeamMembers />
			<Faq />
		</>
	);
}

export default TeamPage;
