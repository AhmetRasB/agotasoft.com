import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";

import { buildAlternates } from "@/lib/i18n/config";
export const metadata = {
	title: "Narxlar | AgotaSoft",
	description: "Ishga tushirilgan mahsulotlarning boshlang'ich narxlari va AgotaSoft ERP, CRM, LMS uchun kutish ro'yxati. Onlayn to'lov qabul qilinmaydi.",
	author: "AgotaSoft",
	alternates: buildAlternates("/pricing", "uz"),
	openGraph: { title: "Narxlar | AgotaSoft", description: "Ishga tushirilgan mahsulotlarning boshlang'ich narxlari va AgotaSoft ERP, CRM, LMS uchun kutish ro'yxati. Onlayn to'lov qabul qilinmaydi.", type: "website", url: "https://agotasoft.com/uz/pricing" },
	twitter: { card: "summary_large_image", title: "Narxlar | AgotaSoft", description: "Ishga tushirilgan mahsulotlarning boshlang'ich narxlari va AgotaSoft ERP, CRM, LMS uchun kutish ro'yxati. Onlayn to'lov qabul qilinmaydi." },
};

function PricingLayout({ children }) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}

export default PricingLayout;
