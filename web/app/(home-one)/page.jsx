import AiHero from "@/components/ai/AiHero";
import { AgentsSection, AiCta, HowItWorks, ModulesSection, ProductTour, ReadyProducts, TrustCards } from "@/components/ai/Sections";

function Home() {
	return (
		<>
			<AiHero />
			<HowItWorks />
			<AgentsSection />
			<ProductTour />
			<ModulesSection />
			<TrustCards />
			<ReadyProducts />
			<AiCta />
		</>
	);
}

export default Home;
