import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Security and privacy | AgotaSoft ERP",
	description: "Approval principle, tamper-evident audit log, role permissions and data isolation between companies, plus what we have not done yet.",
	author: "AgotaSoft",
	alternates: buildAlternates("/guvenlik", "en", { onlyLocales: ["tr", "en"] }),
	openGraph: { title: "Security and privacy | AgotaSoft ERP", description: "Approval principle, tamper-evident audit log, role permissions and data isolation between companies, plus what we have not done yet.", type: "website", url: "https://agotasoft.com/en/guvenlik" },
	twitter: { card: "summary_large_image", title: "Security and privacy | AgotaSoft ERP", description: "Approval principle, tamper-evident audit log, role permissions and data isolation between companies, plus what we have not done yet." },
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
