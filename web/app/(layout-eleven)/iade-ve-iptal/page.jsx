import TermsContent from "@/components/terms-page/TermsContent";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	alternates: buildAlternates("/iade-ve-iptal", "tr", { onlyLocale: "tr" }),
	title: "İade ve İptal Koşulları | AgotaSoft",
	description: "AgotaSoft abonelik iptali, cayma hakkı ve iade koşulları. Online ödeme alınmaz; satışlar sözleşme ile yapılır.",
};

function RefundPage() {
	return <TermsContent pageKey="refund" />;
}

export default RefundPage;
