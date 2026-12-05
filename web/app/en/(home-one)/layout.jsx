import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "AgotaSoft ERP | The AI-native ERP that never posts without approval",
	description: "In AgotaSoft ERP, agents prepare bank, e-document, collections and month-end work; you approve. In pilot, V1 in March 2027.",
	author: "AgotaSoft",
	alternates: buildAlternates("/", "en"),
	openGraph: {
		title: "AgotaSoft ERP: the ERP that never writes a line without your approval",
		description: "Agents prepare, you approve. See the ledger effect before anything is posted. Pilot · V1 March 2027.",
		type: "website",
		url: "https://agotasoft.com/en/",
	},
	twitter: {
		card: "summary_large_image",
		title: "AgotaSoft ERP | The AI-native ERP that never posts without approval",
		description: "In AgotaSoft ERP, agents prepare bank, e-document, collections and month-end work; you approve. In pilot, V1 in March 2027.",
	},
};
function LayoutOne({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default LayoutOne;
