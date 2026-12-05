import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP для консультантов | Месяц клиента уже готов",
	description: "Чек-лист закрытия, предварительные проверки, заметки консультанта и выгрузка. Пилот AgotaSoft ERP для финансовых консультантов, V1 в марте 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/musavir", "ru"),
	openGraph: { title: "AgotaSoft ERP для консультантов | Месяц клиента уже готов", description: "Чек-лист закрытия, предварительные проверки, заметки консультанта и выгрузка. Пилот AgotaSoft ERP для финансовых консультантов, V1 в марте 2027.", type: "website", url: "https://agotasoft.com/ru/musavir" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP для консультантов | Месяц клиента уже готов", description: "Чек-лист закрытия, предварительные проверки, заметки консультанта и выгрузка. Пилот AgotaSoft ERP для финансовых консультантов, V1 в марте 2027." },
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
