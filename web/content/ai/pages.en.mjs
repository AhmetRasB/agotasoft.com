// EN content for the inner pages rendered by components/ai/AiBlocks.jsx.
// Rule: only what exists is described as existing; everything else carries pilot / coming soon / planned.
const contact = (slug) => `/contact-us?urun=${slug}#demo`;

const soonAside = (extra = []) => [
	{ label: "Status", value: "Coming soon" },
	{ label: "Date", value: "Not set yet" },
	...extra,
	{ label: "Price", value: "Not announced; we are not taking payments right now" },
];

export const pages = {
	about_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Istanbul · two founders",
				title: "We are building an ERP that leaves repetitive work to agents and decisions to people",
				subtitle: "AgotaSoft is a two-person team building an AI-native ERP for Turkish SMEs. We design our side products as modules of the same ERP; some are live today.",
				cta_primary: "Contact us",
				cta_primary_url: "/contact-us",
				cta_secondary: "Meet the team",
				cta_secondary_url: "/team",
			},
			{
				type: "facts",
				eyebrow: "In short",
				title: "What to know about AgotaSoft",
				rows: [
					{ label: "Location", value: "Üsküdar, Istanbul" },
					{ label: "Team", value: "Two people: founder and co-founder" },
					{ label: "Main product", value: "AgotaSoft ERP · in pilot, V1 March 2027" },
					{ label: "Live products", value: "Pre-Accounting, Kârlılık.NET, QR Menu, Cepte Ne Var, Görevim Ne (beta), Planlayalim" },
					{ label: "Coming soon", value: "CRM, LMS, Mobile Barcode and ERP modules" },
					{ label: "References", value: "Three custom software projects (not AgotaSoft ERP)" },
					{ label: "Payment", value: "We are not taking payments right now" },
				],
			},
			{
				type: "features",
				eyebrow: "How we work",
				title: "Four rules",
				soft: true,
				items: [
					{ icon: "fas fa-user-check", title: "Approval first", text: "Agents prepare, an authorised person approves. Not a single line is posted without approval." },
					{ icon: "fas fa-scale-balanced", title: "We describe what exists", text: "On this site we only describe what works. Anything in development is labelled pilot, coming soon or roadmap." },
					{ icon: "fas fa-comments", title: "Direct contact", text: "There is no sales team in between; the founders answer your questions." },
					{ icon: "fas fa-cubes", title: "One core", text: "One ERP and its modules instead of scattered apps: shared data, shared permissions, one login." },
				],
			},
			{
				type: "list",
				title: "Startup programmes we are part of",
				text: "Taking part in these programmes does not mean our products are endorsed or that a partnership exists.",
				items: ["Claude for Startups (Anthropic)", "ElevenLabs", "Cloudflare for Startups", "AWS (coming soon)"],
			},
			{
				type: "links",
				eyebrow: "More",
				title: "Take a closer look",
				items: [
					{ eyebrow: "Product", title: "AgotaSoft ERP", text: "V1 scope, agents, screens and roadmap.", url: "/erp", link_label: "ERP page" },
					{ eyebrow: "Trust", title: "Security and KVKK", text: "How data is protected, and what we have not done yet.", url: "/guvenlik", link_label: "Security page" },
					{ eyebrow: "Work", title: "References", text: "Custom software projects we have built.", url: "/portfolio", link_label: "References" },
				],
			},
			{ type: "cta", title: "Have a question?", text: "Write to us about a product, early access or a custom project; the founders will reply.", button: "Contact us", url: "/contact-us" },
		],
	},

	service_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Core ERP + modules + ready products",
				title: "One core, products that grow with your needs",
				subtitle: "AgotaSoft ERP is the core; modules are built on top of it. We also have ready products you can use today and a custom software service.",
				cta_primary: "Tell us what you need",
				cta_primary_url: "/contact-us",
				cta_secondary: "Full catalogue",
				cta_secondary_url: "/solutions",
			},
			{
				type: "links",
				eyebrow: "Four areas",
				title: "What we offer",
				items: [
					{ eyebrow: "Core", tag: "Pilot", title: "AgotaSoft ERP", text: "Sales, stock, purchasing, bank and accounting in one system; agents prepare the repetitive work.", url: "/erp", link_label: "Explore the ERP" },
					{ eyebrow: "Modules", tag: "Coming soon", title: "ERP modules", text: "Bank, collections, quotes, warehouse, payroll and more: add-on modules that work on the same data.", url: "/solutions", link_label: "See the catalogue" },
					{ eyebrow: "Ready products", tag: "Live", done: true, title: "Available today", text: "Pre-Accounting, Kârlılık.NET, QR Menu and more; public prices, with a demo or trial.", url: "/pricing", link_label: "See pricing" },
					{ eyebrow: "Service", tag: "Live", done: true, title: "Custom software and corporate websites", text: "An app built for your company, or a corporate site with an admin panel.", url: "/kurumsal-website", link_label: "Corporate websites" },
				],
			},
			{
				type: "links",
				eyebrow: "Live",
				title: "Products you can use today",
				soft: true,
				items: [
					{ tag: "Live", done: true, title: "AgotaSoft Pre-Accounting", text: "Multi-currency, barcode sales; iOS app and web panel.", url: "/pre-accounting", link_label: "View the product" },
					{ tag: "Live", done: true, title: "Kârlılık.NET", text: "Net profit for marketplace sellers, after commission, shipping and ads.", url: "/karlilik", link_label: "View the product" },
					{ tag: "Live", done: true, title: "AgotaSoft QR Menu", text: "QR menu, table ordering, kitchen display and bills.", url: "/adisyon-qr", link_label: "View the product" },
					{ tag: "Live", done: true, title: "Cepte Ne Var", text: "Spending and budget coach on WhatsApp.", url: "https://ceptenevar.com", link_label: "ceptenevar.com" },
					{ tag: "Beta", title: "Görevim Ne", text: "Task management from your messaging app.", url: "https://gorevimne.com", link_label: "gorevimne.com" },
					{ tag: "Live", done: true, title: "Planlayalim", text: "Calendar, online booking and client book in one app.", url: "https://planlayalim.com", link_label: "planlayalim.com" },
				],
			},
			{
				type: "links",
				eyebrow: "Coming soon",
				title: "In preparation",
				items: [
					{ tag: "Coming soon", title: "AgotaSoft CRM", text: "Customers, opportunities and sales pipeline, on the same data as the ERP customer account.", url: "/crm", link_label: "See the plan" },
					{ tag: "Coming soon", title: "AgotaSoft LMS", text: "Corporate training, exams and progress tracking.", url: "/lms", link_label: "See the plan" },
					{ tag: "Coming soon", title: "Mobile Barcode", text: "Stock counts by phone; differences go to the ERP for approval.", url: "/mobil-barkod", link_label: "See the plan" },
				],
			},
			{
				type: "steps",
				eyebrow: "Getting started",
				title: "How we start",
				items: [
					{ title: "Write to us", text: "Tell us what you need and which software you use through the contact form." },
					{ title: "Let's talk", text: "In a short call with the founders, we work out which product fits." },
					{ title: "Let's begin", text: "Most live products have a demo or trial; for the ERP, we add you to the pilot queue." },
				],
			},
			{ type: "cta", title: "Not sure which one fits?", text: "Tell us briefly and we will choose the right product together. We are not taking payments right now.", button: "Contact us", url: "/contact-us" },
		],
	},

	crm_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Coming soon · date not set yet",
				title: "Everything about a customer, next to their ERP account",
				subtitle: "AgotaSoft CRM is being designed to keep customers, opportunities and the sales pipeline on the same data as the ERP. It is not live yet; the waiting list for early users is open.",
				cta_primary: "Join the waiting list",
				cta_primary_url: contact("crm"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Planned scope",
				title: "What we have in mind for the first version",
				numbered: true,
				items: [
					{ status: "Planned", title: "Customer and contact cards", text: "One shared record with the ERP customer account; the same customer is never created twice." },
					{ status: "Planned", title: "Opportunities and sales pipeline", text: "Track quotes by stage, with expected amount and date." },
					{ status: "Planned", title: "From quote to order", text: "An approved quote becomes an order in the ERP; no duplicate data." },
					{ status: "Planned", title: "Activities and tasks", text: "Calls, meetings and reminders on the customer card." },
					{ status: "Planned", title: "Balance visibility", text: "Sales reps see the customer's open balance and due dates." },
					{ status: "Planned", title: "Sales reports", text: "Pipeline value, win rate and a summary per sales rep." },
				],
				note: "The scope will be settled together with pilot users. What is written here is a plan, not a promise.",
			},
			{
				type: "split",
				eyebrow: "Why together with the ERP",
				title: "Three things lost in a separate CRM",
				text: "In a separate CRM, customers get created twice, balances are not visible, and data is copied when a quote becomes an order. AgotaSoft CRM is being designed to use the customer account, quote and collections data in the ERP directly.",
				bullets: ["One customer record", "Sales reps see the open balance", "An approved quote becomes an order in the ERP"],
				aside_title: "Status",
				aside: soonAside([{ label: "Linked product", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Frequently asked questions",
				items: [
					{ q: "When will it go live?", a: "We are not giving a date. AgotaSoft ERP V1 (March 2027) comes first. People on the waiting list will hear from us first." },
					{ q: "Will I be able to use the CRM without the ERP?", a: "We have not decided yet. The design is built on shared data with the ERP; we will consider standalone use based on pilot feedback." },
					{ q: "Will I be able to bring over my current customer list?", a: "Importing customers and contacts from Excel or CSV is planned. Details will be settled closer to launch." },
				],
			},
			{ type: "cta", title: "Be one of the first users", text: "Join the waiting list; we will let you know as the plan takes shape.", button: "Join the waiting list", url: contact("crm") },
		],
	},

	lms_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Coming soon · date not set yet",
				title: "Plan and measure corporate training in one place",
				subtitle: "AgotaSoft LMS is being designed to bring courses, exams and progress tracking together. It is not live yet; the waiting list is open.",
				cta_primary: "Join the waiting list",
				cta_primary_url: contact("lms"),
				cta_secondary: "Other products",
				cta_secondary_url: "/service",
			},
			{
				type: "features",
				eyebrow: "Planned scope",
				title: "What we have in mind for the first version",
				numbered: true,
				items: [
					{ status: "Planned", title: "Courses and content", text: "Videos, documents and course flow; you set the order of the content." },
					{ status: "Planned", title: "Online exams", text: "Question bank, time limits and automatic scoring." },
					{ status: "Planned", title: "Training plan", text: "Assign required training by role or department." },
					{ status: "Planned", title: "Progress reports", text: "Who has completed which training, and who still has gaps." },
					{ status: "Planned", title: "Certificates", text: "An automatic certificate for those who complete a course." },
					{ status: "Planned", title: "Phone access", text: "Works in the phone's browser, with no separate app needed." },
				],
				note: "The scope will be settled together with pilot users. What is written here is a plan, not a promise.",
			},
			{
				type: "split",
				eyebrow: "Who it is for",
				title: "For teams that track training in Excel and email",
				text: "We are building one place for businesses that run required training, onboarding and internal exams with scattered files.",
				bullets: ["HR and training managers", "Branch and field teams", "New employee onboarding"],
				aside_title: "Status",
				aside: soonAside(),
				soft: true,
			},
			{
				type: "faq",
				title: "Frequently asked questions",
				items: [
					{ q: "When will it go live?", a: "We are not giving a date. People on the waiting list will hear from us first." },
					{ q: "Will it connect to AgotaSoft ERP?", a: "We are considering pulling the staff list from the ERP; we also want the LMS to work on its own." },
					{ q: "Will I be able to upload my existing training content?", a: "Video and document uploads are planned. SCORM support has not been decided yet." },
				],
			},
			{ type: "cta", title: "Be one of the first users", text: "Join the waiting list; we will let you know as the plan takes shape.", button: "Join the waiting list", url: contact("lms") },
		],
	},

	barkod_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Coming soon · ERP module",
				title: "Stock counts by phone, on the same data as ERP stock",
				subtitle: "Mobile Barcode is being designed for counts, goods in and out, and transfers in the warehouse and store using the phone camera. It will work with AgotaSoft ERP stock data.",
				cta_primary: "Join the waiting list",
				cta_primary_url: contact("mobil-barkod"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Planned scope",
				title: "What we have in mind for the first version",
				numbered: true,
				items: [
					{ status: "Planned", title: "Camera scanning", text: "Scan barcodes and QR codes with the phone camera, with no separate scanner." },
					{ status: "Planned", title: "Stock counts", text: "Count sheets, counts by shelf and a list of differences." },
					{ status: "Planned", title: "Goods in, goods out, transfers", text: "Goods receipt, dispatch and transfers between warehouses." },
					{ status: "Planned", title: "Product lookup", text: "Stock, price and shelf location of the scanned product." },
				],
				note: "The scope will be settled together with pilot users. What is written here is a plan, not a promise.",
			},
			{
				type: "split",
				eyebrow: "Approval principle",
				title: "A count difference does not change stock on its own",
				text: "The count result goes to the ERP approval queue as a proposed adjustment. Once an authorised person reviews and approves the difference, the stock entry is created; every action is logged with who approved it.",
				bullets: ["The difference list is reviewed first", "Once approved, an adjustment slip is created", "If needed, it is undone with a reversing entry"],
				aside_title: "Status",
				aside: soonAside([{ label: "Linked product", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Frequently asked questions",
				items: [
					{ q: "Will I need a separate barcode scanner?", a: "The plan is to scan with the phone camera. We will consider Bluetooth scanner support later." },
					{ q: "When will it go live?", a: "We are not giving a date; it will come after AgotaSoft ERP V1." },
				],
			},
			{ type: "cta", title: "Still counting stock on paper?", text: "Join the waiting list; we will reach out for the first trials.", button: "Join the waiting list", url: contact("mobil-barkod") },
		],
	},

	web_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Live · service",
				title: "A fast, searchable corporate site with an admin panel",
				subtitle: "We build a website designed for your company, with content you can update yourself. This site runs on the same setup.",
				cta_primary: "Request a quote",
				cta_primary_url: contact("kurumsal-website"),
				cta_secondary: "Sample project",
				cta_secondary_url: "/portfolio/simad-brode",
			},
			{
				type: "features",
				eyebrow: "What is included",
				title: "What a corporate site should have",
				items: [
					{ icon: "fas fa-pen-ruler", title: "Custom design", text: "Not a ready-made theme; designed around your brand and content." },
					{ icon: "fas fa-sliders", title: "Admin panel", text: "Update pages, products, team and FAQ content without writing code." },
					{ icon: "fas fa-language", title: "Multilingual setup", text: "Each language at its own address; agotasoft.com is live in five languages." },
					{ icon: "fas fa-magnifying-glass", title: "Search engine basics", text: "Sitemap, language tags, structured data and fast pages." },
					{ icon: "fas fa-envelope-open-text", title: "Contact form", text: "With email notifications and abuse limits." },
					{ icon: "fas fa-server", title: "Launch support", text: "Help with domain, hosting and Cloudflare settings." },
				],
			},
			{
				type: "steps",
				eyebrow: "Process",
				title: "Live in three steps",
				soft: true,
				items: [
					{ title: "Discovery", text: "Together we work out your goal, pages and content." },
					{ title: "Design", text: "We present the home page and inner page designs for your approval." },
					{ title: "Development and launch", text: "We build the site, add the content and put it live; we show you how to use the panel." },
				],
			},
			{
				type: "split",
				eyebrow: "Example",
				title: "How agotasoft.com is built",
				text: "Pages are generated in advance and published as static files; content comes from an admin panel running on PHP and MySQL.",
				bullets: ["Static pages: load fast, small attack surface", "Content from the panel, published in one click", "Five languages, each at its own address"],
				link: "/portfolio/simad-brode",
				link_label: "See the Şimad Brode project",
			},
			{
				type: "faq",
				title: "Frequently asked questions",
				items: [
					{ q: "How much does it cost?", a: "It depends on the scope. Tell us what you need and we will prepare a quote. We are not taking online payments right now." },
					{ q: "How long does it take?", a: "It depends on the number of pages and whether the content is ready. We give a timeline with the quote." },
					{ q: "Can I update the site myself later?", a: "Yes. You can change text, images, team, FAQ and other content from the admin panel." },
				],
			},
			{ type: "cta", title: "Want to renew your site?", text: "Tell us about your current site and your goal, and we will prepare a quote.", button: "Request a quote", url: contact("kurumsal-website") },
		],
	},
};

// Replaces the CMS FAQ collection (published from the DB in TR; static JSON in the other languages).
export const faq = [
	{ column: "1", question: "Can I use AgotaSoft ERP today?", answer: "Not yet. AgotaSoft ERP is in pilot; V1 ships in March 2027. For early access, write to us through the contact form." },
	{ column: "1", question: "What does \"AI-native ERP\" mean?", answer: "Agents prepare repetitive work such as bank matching, incoming e-documents, collection reminders and month-end; you approve. Not a single line is posted without approval." },
	{ column: "1", question: "How is my data protected?", answer: "Each company's data is kept separate, and access is limited by role permissions. Details, and what we have not done yet, are on the Security and KVKK page." },
	{ column: "1", question: "Which of your products are live today?", answer: "Pre-Accounting, Kârlılık.NET, QR Menu, Cepte Ne Var, Görevim Ne (beta) and Planlayalim. CRM, LMS and Mobile Barcode are coming soon." },
	{ column: "1", question: "Can I switch from my current software?", answer: "Importing opening balances and open items into AgotaSoft ERP is among the V1 goals. Mention the software you use in the form." },
	{ column: "2", question: "Do you take payments?", answer: "No, we are not taking payments right now. You can see the price of products with public pricing; instead of buying, contact us." },
	{ column: "2", question: "Is there a free demo or trial?", answer: "Most of our live products have a free demo or trial; the length depends on the product. AgotaSoft ERP is in pilot: contact us for early access." },
	{ column: "2", question: "Do you have e-invoice and GİB integration?", answer: "In Pre-Accounting, each invoice is assigned a document type (e-invoice, e-archive or paper); there is no integrator connection that sends directly to GİB. In AgotaSoft ERP V1, documents are uploaded to the GİB portal manually and tracked; an integrator connection comes in a later version." },
	{ column: "2", question: "Can I use it on my phone?", answer: "Pre-Accounting has an iOS app and a web panel. In AgotaSoft ERP, a mobile screen for approvals is part of the V1 design." },
	{ column: "2", question: "How does support work?", answer: "You can reach us at info@agotasoft.com and by phone; the founders answer your questions. We do not commit to a specific response time." },
];

export const meta = {
	about: { title: "About us | AgotaSoft", description: "AgotaSoft is a two-person team building an AI-native ERP for Turkish SMEs. What we do, how we work and which products are live today." },
	service: { title: "Solutions | AgotaSoft ERP, modules and ready products", description: "The AgotaSoft ERP core, upcoming modules, ready products you can use today and a custom software service." },
	crm: { title: "AgotaSoft CRM | Coming soon: customers and sales on ERP data", description: "AgotaSoft CRM is designed to keep customers, opportunities and the sales pipeline on the same data as the ERP. Coming soon; waiting list open." },
	lms: { title: "AgotaSoft LMS | Coming soon: corporate training and exams", description: "AgotaSoft LMS will bring courses, exams, training plans and progress reports together. Coming soon; waiting list open." },
	barkod: { title: "Mobile Barcode | Coming soon: stock counts by phone", description: "Stock counts, goods in and out, and transfers with the phone camera. Count differences go to the ERP for approval. Coming soon; waiting list open." },
	web: { title: "Corporate Website | Multilingual site with an admin panel", description: "A corporate website with custom design, an admin panel, multilingual setup and search engine basics. Write to us for a quote." },
};
