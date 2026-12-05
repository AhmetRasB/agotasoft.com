import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft LMS | Ýakynda: korporatiw okuw we synaglar",
	description: "Sapaklary, synaglary, okuw meýilnamasyny we öňegidiş hasabatlaryny bir ýerde jemlejek AgotaSoft LMS. Ýakynda; garaşylýanlaryň sanawy açyk.",
	author: "AgotaSoft",
	alternates: buildAlternates("/lms", "tk"),
	openGraph: { title: "AgotaSoft LMS | Ýakynda: korporatiw okuw we synaglar", description: "Sapaklary, synaglary, okuw meýilnamasyny we öňegidiş hasabatlaryny bir ýerde jemlejek AgotaSoft LMS. Ýakynda; garaşylýanlaryň sanawy açyk.", type: "website", url: "https://agotasoft.com/tk/lms" },
	twitter: { card: "summary_large_image", title: "AgotaSoft LMS | Ýakynda: korporatiw okuw we synaglar", description: "Sapaklary, synaglary, okuw meýilnamasyny we öňegidiş hasabatlaryny bir ýerde jemlejek AgotaSoft LMS. Ýakynda; garaşylýanlaryň sanawy açyk." },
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
