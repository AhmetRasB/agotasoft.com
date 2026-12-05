import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Безопасность AgotaSoft ERP | Доверие по архитектуре",
	description: "Как AgotaSoft ERP защищает ваши данные: подтверждение проводок, журнал аудита, ролевые права, изоляция компаний. И что мы ещё не сделали.",
	author: "AgotaSoft",
	alternates: buildAlternates("/guvenlik", "ru"),
	openGraph: { title: "Безопасность AgotaSoft ERP | Доверие по архитектуре", description: "Как AgotaSoft ERP защищает ваши данные: подтверждение проводок, журнал аудита, ролевые права, изоляция компаний. И что мы ещё не сделали.", type: "website", url: "https://agotasoft.com/ru/guvenlik" },
	twitter: { card: "summary_large_image", title: "Безопасность AgotaSoft ERP | Доверие по архитектуре", description: "Как AgotaSoft ERP защищает ваши данные: подтверждение проводок, журнал аудита, ролевые права, изоляция компаний. И что мы ещё не сделали." },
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
