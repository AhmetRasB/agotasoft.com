import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Corporate Website | Multilingual site with an admin panel",
	description: "A corporate website with custom design, an admin panel, multilingual setup and search engine basics. Write to us for a quote.",
	author: "AgotaSoft",
	alternates: buildAlternates("/kurumsal-website", "en"),
	openGraph: { title: "Corporate Website | Multilingual site with an admin panel", description: "A corporate website with custom design, an admin panel, multilingual setup and search engine basics. Write to us for a quote.", type: "website", url: "https://agotasoft.com/en/kurumsal-website" },
	twitter: { card: "summary_large_image", title: "Corporate Website | Multilingual site with an admin panel", description: "A corporate website with custom design, an admin panel, multilingual setup and search engine basics. Write to us for a quote." },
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
