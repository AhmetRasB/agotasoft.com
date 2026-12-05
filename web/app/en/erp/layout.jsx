import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "AgotaSoft ERP | AI-native ERP: agents prepare, you approve",
	description: "Sales, stock, purchasing, bank and accounting in one system; agents prepare the repetitive work. V1 scope, screens and roadmap. Pilot · V1 March 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/erp", "en"),
	openGraph: {
		title: "AgotaSoft ERP | AI-native ERP",
		description: "Agents prepare, you approve. V1 scope, screens and roadmap.",
		type: "website",
		url: "https://agotasoft.com/en/erp",
	},
	twitter: {
		card: "summary_large_image",
		title: "AgotaSoft ERP | AI-native ERP: agents prepare, you approve",
		description: "Sales, stock, purchasing, bank and accounting in one system; agents prepare the repetitive work. V1 scope, screens and roadmap. Pilot · V1 March 2027.",
	},
};

function ERPLayout({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default ERPLayout;
