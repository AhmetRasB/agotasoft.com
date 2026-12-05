import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | AI-native ERP, которая ничего не проводит без подтверждения",
	description: "В AgotaSoft ERP агенты готовят работу по банку, e-документам, взысканию задолженности и закрытию месяца; вы подтверждаете. Пилот, V1 в марте 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/", "ru"),
	openGraph: { title: "AgotaSoft ERP | AI-native ERP, которая ничего не проводит без подтверждения", description: "В AgotaSoft ERP агенты готовят работу по банку, e-документам, взысканию задолженности и закрытию месяца; вы подтверждаете. Пилот, V1 в марте 2027.", type: "website", url: "https://agotasoft.com/ru/" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP | AI-native ERP, которая ничего не проводит без подтверждения", description: "В AgotaSoft ERP агенты готовят работу по банку, e-документам, взысканию задолженности и закрытию месяца; вы подтверждаете. Пилот, V1 в марте 2027." },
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
