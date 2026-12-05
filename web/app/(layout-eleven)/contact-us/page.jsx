import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import ContactContent from "@/components/contact-page/ContactContent";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	alternates: buildAlternates("/contact-us"),
	title: "AgotaSoft İletişim | Bize ulaşın",
	description: "Ürünlerimiz, erken erişim ya da projeleriniz için bizimle iletişime geçin.",
	keywords: "AgotaSoft iletişim, erken erişim, AgotaSoft ERP",
	author: "AgotaSoft",
	openGraph: {
		title: "AgotaSoft İletişim | Bize ulaşın",
		description: "Yazılım çözümlerimiz hakkında bilgi almak için bizimle iletişime geçin.",
		type: "website",
		url: "https://agotasoft.com/contact-us",
	},
};

function ContactUs() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.contact.title" fallback="İletişim" />} subtitle={<CmsText path="pages.contact.hero_subtitle" fallback="" />} />
			<ContactContent />
		</>
	);
}

export default ContactUs;
