import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft ERP for accountants | Your client's month, ready for you",
	description: "Close checklist, pre-checks, accountant notes and export. AgotaSoft ERP accountant pilot, V1 March 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/musavir", "en", { onlyLocales: ["tr", "en"] }),
	openGraph: { title: "AgotaSoft ERP for accountants | Your client's month, ready for you", description: "Close checklist, pre-checks, accountant notes and export. AgotaSoft ERP accountant pilot, V1 March 2027.", type: "website", url: "https://agotasoft.com/en/musavir" },
	twitter: { card: "summary_large_image", title: "AgotaSoft ERP for accountants | Your client's month, ready for you", description: "Close checklist, pre-checks, accountant notes and export. AgotaSoft ERP accountant pilot, V1 March 2027." },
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
