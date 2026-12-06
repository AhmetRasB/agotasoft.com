import TermsContent from "@/components/terms-page/TermsContent";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	alternates: buildAlternates("/kvkk", "tr", { onlyLocale: "tr" }),
	title: "KVKK Aydınlatma Metni | AgotaSoft",
	description: "AgotaSoft'un 6698 sayılı KVKK kapsamında kişisel verileri hangi amaçla, hangi hukuki sebeple işlediği ve haklarınız.",
};

function KvkkPage() {
	return <TermsContent pageKey="kvkk" />;
}

export default KvkkPage;
