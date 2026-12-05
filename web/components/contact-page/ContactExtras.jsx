"use client";

import { useCms } from "@/hooks/useCms";
import { SectionHead } from "@/components/ai/shared";

export default function ContactExtras() {
	const cms = useCms();
	const page = cms.pages?.contact || {};
	const settings = cms.settings || {};
	const email = settings.email || "info@agotasoft.com";
	const calendly = settings.calendly_url;
	const map = settings.map_embed;

	const options = [
		calendly
			? {
					icon: "fas fa-calendar",
					title: page.calendar_title || "Randevu Al",
					text: page.calendar_text || "Uygun saatte detaylı görüşme ayarlayın",
					button: page.calendar_button || "Randevu Al",
					href: calendly,
					external: true,
				}
			: null,
		settings.phone
			? {
					icon: "fas fa-phone",
					title: page.phone_title || "Hemen Arayın",
					text: page.phone_text || "Sorularınız için bizi arayabilirsiniz",
					button: settings.phone,
					href: `tel:${settings.phone.replace(/[^\d+]/g, "")}`,
				}
			: null,
		{
			icon: "fas fa-envelope",
			title: page.email_title || "E-posta Gönder",
			text: page.email_text || "Detaylı sorularınızı e-posta ile iletin",
			button: page.email_button || "E-posta Gönder",
			href: `mailto:${email}`,
		},
	].filter(Boolean);

	return (
		<>
			<section className="agf-section ai-band">
				<div className="agf-container">
					<SectionHead title={page.quick_title || "Diğer yollar"} subtitle={page.quick_subtitle} />
					<div className={options.length === 3 ? "ai-grid3" : "ai-two"}>
						{options.map((opt) => (
							<a className="ai-card ai-trust" href={opt.href} key={opt.title} {...(opt.external ? { target: "_blank", rel: "noreferrer" } : {})}>
								<span className="ai-icon" aria-hidden="true">
									<i className={opt.icon}></i>
								</span>
								<h3>{opt.title}</h3>
								<p>{opt.text}</p>
								<span className="ai-link">
									{opt.button} <i className="fas fa-arrow-right" aria-hidden="true"></i>
								</span>
							</a>
						))}
					</div>
				</div>
			</section>

			{map ? (
				<section className="agf-section--tight">
					<div className="agf-container">
						<div className="agf-contact-map">
							<iframe src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="AgotaSoft Ofis Konumu"></iframe>
							<div className="agf-contact-map-badge">
								<p style={{ margin: "0 0 2px", fontSize: 14, fontWeight: 600 }}>{page.map_label || "AgotaSoft"}</p>
								<p className="agf-small" style={{ margin: 0 }}>
									{settings.address}
								</p>
							</div>
						</div>
					</div>
				</section>
			) : null}
		</>
	);
}
