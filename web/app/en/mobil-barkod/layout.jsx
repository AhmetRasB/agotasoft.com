import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "Mobile Barcode | Coming soon: stock counts by phone",
	description: "Stock counts, goods in and out, and transfers with the phone camera. Count differences go to the ERP for approval. Coming soon; waiting list open.",
	author: "AgotaSoft",
	alternates: buildAlternates("/mobil-barkod", "en"),
	openGraph: { title: "Mobile Barcode | Coming soon: stock counts by phone", description: "Stock counts, goods in and out, and transfers with the phone camera. Count differences go to the ERP for approval. Coming soon; waiting list open.", type: "website", url: "https://agotasoft.com/en/mobil-barkod" },
	twitter: { card: "summary_large_image", title: "Mobile Barcode | Coming soon: stock counts by phone", description: "Stock counts, goods in and out, and transfers with the phone camera. Count differences go to the ERP for approval. Coming soon; waiting list open." },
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
