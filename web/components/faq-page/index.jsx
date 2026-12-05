import Faq from "@/components/home/home-five/faq";

// The FAQ page already shows the title in the page head, so the list stands alone here.
export default function FaqPageList() {
	return <Faq heading={false} />;
}
