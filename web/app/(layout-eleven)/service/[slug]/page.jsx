import BreadCrumb from "@/components/common/Breadcrumb";
import { cmsList, staticParamsFor } from "@/lib/cms/staticParams";
import { findItem } from "@/lib/cms/itemSlug";
import { SITE_URL } from "@/lib/i18n/config";

// Old per-service detail pages. Each product now has its own page, so these URLs only point there.
// Static export cannot send a 301, so the page is noindex with a canonical to the product page.
const MOVED = {
	"erp-sistemi": "/erp",
	"crm-sistemi": "/crm",
	"-n-muhasebe": "/pre-accounting",
	"lms-sistemi": "/lms",
	"karlilik-net": "/karlilik",
	"adisyon-qr": "/adisyon-qr",
	"kurumsal-website": "/kurumsal-website",
	"mobil-barkod-sistemi": "/mobil-barkod",
};

function targetFor(slug) {
	return MOVED[slug] || "/service";
}

export function generateStaticParams() {
	return staticParamsFor("services");
}

export function generateMetadata({ params }) {
	const item = findItem(cmsList("services"), params.slug) || {};
	return {
		title: `${item.title || "Ürünler"} | AgotaSoft`,
		description: "Bu sayfa taşındı. Ürünün güncel sayfasına bağlantı.",
		robots: { index: false, follow: true },
		alternates: { canonical: `${SITE_URL}${targetFor(params.slug)}/` },
	};
}

export default function ServiceItemPage({ params }) {
	const item = findItem(cmsList("services"), params.slug) || {};
	const target = targetFor(params.slug);
	return (
		<>
			<BreadCrumb title={item.title || "Ürünler"} subtitle="Bu sayfa taşındı. Ürünün güncel bilgileri artık kendi sayfasında." />
			<section className="agf-section--tight ai-band">
				<div className="agf-container">
					<div className="ai-info">
						<div>
							<h2 className="agf-headline ai-h3">Güncel sayfaya geçin</h2>
							<p>Durum etiketleri, özellikler ve iletişim bilgisi ürün sayfasında tutuluyor.</p>
						</div>
						<a className="agf-btn agf-btn--primary" href={`${target}/`}>
							{target === "/service" ? "Tüm ürünler" : `${item.title || "Ürün"} sayfası`}
						</a>
					</div>
				</div>
			</section>
		</>
	);
}
