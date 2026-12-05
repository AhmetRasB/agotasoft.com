import Footer from "@/components/home/home-one/footer";
import Header from "@/components/home/home-one/header/multi-page";
import { buildAlternates } from "@/lib/i18n/config";

export const metadata = {
	title: "AgotaSoft LMS | Coming soon: corporate training and exams",
	description: "AgotaSoft LMS will bring courses, exams, training plans and progress reports together. Coming soon; waiting list open.",
	author: "AgotaSoft",
	alternates: buildAlternates("/lms", "en"),
	openGraph: { title: "AgotaSoft LMS | Coming soon: corporate training and exams", description: "AgotaSoft LMS will bring courses, exams, training plans and progress reports together. Coming soon; waiting list open.", type: "website", url: "https://agotasoft.com/en/lms" },
	twitter: { card: "summary_large_image", title: "AgotaSoft LMS | Coming soon: corporate training and exams", description: "AgotaSoft LMS will bring courses, exams, training plans and progress reports together. Coming soon; waiting list open." },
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
