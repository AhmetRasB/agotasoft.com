import BreadCrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import ContactContent from "@/components/contact-page/ContactContent";

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Contact | AgotaSoft",
	description: "Contact us about our products, early access or your project.",
	author: "AgotaSoft",
	alternates: buildAlternates("/contact-us", "en"),
	openGraph: {
		title: "Contact | AgotaSoft",
		description: "Contact us about our products, early access or your project.",
		type: "website",
		url: "https://agotasoft.com/en/contact-us",
	},
	twitter: {
		card: "summary_large_image",
		title: "Contact | AgotaSoft",
		description: "Contact us about our products, early access or your project.",
	},
};

function ContactUs() {
	return (
		<>
			<BreadCrumb title={<CmsText path="pages.contact.title" fallback="Contact" />} subtitle={<CmsText path="pages.contact.hero_subtitle" fallback="" />} />
			<ContactContent />
		</>
	);
}

export default ContactUs;
