"use client";
import BreadCrumb from "@/components/common/Breadcrumb";
import PricingContent from "@/components/pricing-page/PricingContent";
import { useCms } from "@/hooks/useCms";
import { useLocale } from "@/hooks/useLocale";
import { READY_COPY } from "@/lib/i18n/readyProducts";

function Pricing() {
	const cms = useCms();
	const locale = useLocale();
	const page = cms.pages?.pricing || {};
	return (
		<>
			<BreadCrumb title={page.title || "Fiyatlandırma"} subtitle={(READY_COPY[locale] || READY_COPY.tr).intro} />
			<PricingContent />
		</>
	);
}

export default Pricing;
