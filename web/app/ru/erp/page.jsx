import Breadcrumb from "@/components/common/Breadcrumb";
import CmsText from "@/components/cms/CmsText";
import ErpContent from "@/components/product-pages/ErpLegacyContent";

function ERPPage() {
	return (
		<>
			<Breadcrumb title={<CmsText path="pages.erp.title" fallback="Система AgotaSoft ERP" />} />
			<ErpContent />
		</>
	);
}

export default ERPPage;
