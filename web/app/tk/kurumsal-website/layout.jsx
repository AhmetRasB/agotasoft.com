import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Korporatiw web sahypa | Dolandyryş panelli, köp dilli korporatiw saýt",
	description: "Size ýörite dizaýn, dolandyryş paneli, köp dilli gurluş we gözleg ulgamlary üçin esaslar bilen korporatiw web sahypa. Teklip üçin ýazyň.",
	author: "AgotaSoft",
	alternates: buildAlternates("/kurumsal-website", "tk"),
	openGraph: { title: "Korporatiw web sahypa | Dolandyryş panelli, köp dilli korporatiw saýt", description: "Size ýörite dizaýn, dolandyryş paneli, köp dilli gurluş we gözleg ulgamlary üçin esaslar bilen korporatiw web sahypa. Teklip üçin ýazyň.", type: "website", url: "https://agotasoft.com/tk/kurumsal-website" },
	twitter: { card: "summary_large_image", title: "Korporatiw web sahypa | Dolandyryş panelli, köp dilli korporatiw saýt", description: "Size ýörite dizaýn, dolandyryş paneli, köp dilli gurluş we gözleg ulgamlary üçin esaslar bilen korporatiw web sahypa. Teklip üçin ýazyň." },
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
