import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP | AI-native ERP: агенты готовят, вы подтверждаете",
	description: "Продажи, склад, закупки, банк и бухгалтерия в одной системе; рутинную работу готовят агенты. Состав V1, экраны и дорожная карта. Пилот · V1 в марте 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/erp", "ru"),
	openGraph: { title: "AgotaSoft ERP | AI-native ERP: агенты готовят, вы подтверждаете", description: "Продажи, склад, закупки, банк и бухгалтерия в одной системе; рутинную работу готовят агенты. Состав V1, экраны и дорожная карта. Пилот · V1 в марте 2027.", type: "website", url: "https://agotasoft.com/ru/erp" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP | AI-native ERP: агенты готовят, вы подтверждаете", description: "Продажи, склад, закупки, банк и бухгалтерия в одной системе; рутинную работу готовят агенты. Состав V1, экраны и дорожная карта. Пилот · V1 в марте 2027." },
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
