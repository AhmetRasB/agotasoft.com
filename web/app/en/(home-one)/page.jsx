import AiHero from "@/components/ai/AiHero";
import { AgentsSection, AiCta, HowItWorks, ProductTour, ReadyProducts, TrustCards } from "@/components/ai/Sections";

function Home() {
	return (
		<>
			<AiHero />
			<HowItWorks />
			<AgentsSection />
			<ProductTour />
			<TrustCards />
			<ReadyProducts />
			<AiCta />
		</>
	);
}

export default Home;
