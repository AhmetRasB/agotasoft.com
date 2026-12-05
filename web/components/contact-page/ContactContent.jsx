"use client";

import ContactInfo from "@/components/contact-page/ContactInfo";
import DemoRequestForm from "@/components/contact-page/DemoRequestForm";
import ContactExtras from "@/components/contact-page/ContactExtras";

export default function ContactContent() {
	return (
		<>
			<section className="agf-section ai-band ai-band--soft">
				<div className="agf-container">
					<div className="agf-split agf-split--contact">
						<div className="ai-card">
							<ContactInfo />
						</div>
						<div className="ai-card" id="demo" style={{ scrollMarginTop: 90 }}>
							<DemoRequestForm />
						</div>
					</div>
				</div>
			</section>

			<ContactExtras />
		</>
	);
}
