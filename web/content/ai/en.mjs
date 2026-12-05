// EN content for the AI-native pages.
const contact = "/contact-us?urun=erp#demo";

const agents = {
	eyebrow: "Agents",
	title: "The four repetitive jobs in accounting and finance",
	subtitle: "Each agent owns one job: it gathers the data, drafts the proposal and writes down why. The decision stays with you.",
	badge: "In development",
	trigger_label: "Runs when",
	prepares_label: "Prepares",
	approval_label: "Approval",
	items: [
		{ key: "banka", icon: "fas fa-building-columns", title: "Bank agent", text: "Matches bank transactions to invoices and accounts.", trigger: "A bank statement is imported", prepares: "Match proposals, fee and commission entry drafts", approval: "Saved once you approve; rule-based matches come as a batch" },
		{ key: "ebelge", icon: "fas fa-file-invoice", title: "Incoming e-document agent", text: "Reads incoming e-invoices and receipts and drafts the entry.", trigger: "An e-invoice, e-archive invoice or receipt arrives", prepares: "Journal proposal with account codes, stock item match, duplicate warning", approval: "You review the entry and click \"Approve and post\"" },
		{ key: "kapanis", icon: "fas fa-calendar-check", title: "Close and advisor agent", text: "Gets month-end ready for your accountant.", trigger: "The period end approaches or the accountant leaves a note", prepares: "Close checklist, VAT offset preview, missing document list", approval: "Only an authorised person closes the period" },
		{ key: "tahsilat", icon: "fas fa-hand-holding-dollar", title: "Collections agent", text: "Reminds customers of due receivables and tracks payment promises.", trigger: "A due date arrives or a customer replies", prepares: "Stepped reminder message, payment promise record, visit task for the sales rep", approval: "Every message goes out with your approval" },
	],
	next: { badge: "Next wave", title: "Conditional order agent", text: "Drafts a purchase order when stock falls below the threshold and your price condition is met." },
	principle_title: "Principle",
	principle: "Agents never write to the ledger without approval. Every proposal comes with its reason and its effect on the ledger. Every action is logged with who approved it, and can be undone with a reversing entry.",
};

const tour = {
	eyebrow: "Product tour",
	title: "Screens from the V1 design",
	subtitle: "Keyboard-first at the desk, phone-first in the field. These images come from the V1 design and use sample data.",
	caption: "Design preview · sample data",
	tabs: [
		{ key: "gelen", label: "Inbox", image: "/images/ai/gelen-kutusu.png", alt: "Inbox screen: proposed journal entry and its reasoning for an incoming e-invoice", text: "The proposed entry for an incoming document, its reasoning and similar past entries on one screen." },
		{ key: "banka", label: "Bank", image: "/images/ai/banka.png", alt: "Bank screen: transactions and match proposals", text: "Transactions on the left, match proposals on the right. Rule-based matches come as a batch." },
		{ key: "sor", label: "Ask", image: "/images/ai/sor.png", alt: "Ask screen: a natural-language question and a table answer", text: "Ask your data a question in plain language; the answer shows where the numbers come from." },
		{ key: "aysonu", label: "Month-end", image: "/images/ai/ay-sonu.png", alt: "Month-end close screen: checklist and statuses", text: "The close checklist shows what is done and what is still waiting." },
		{ key: "mobil", label: "Mobile approvals", image: "/images/ai/onaylar-mobil.png", alt: "Approval queue on a phone", text: "Owners approve from their phone; every card shows its effect on the ledger.", mobile: true },
	],
};

const modules = {
	eyebrow: "Modules",
	title: "A solid core today, modular growth tomorrow",
	subtitle: "Our side products are not separate programs but licensed modules of the same ERP. One dataset, one set of permissions, the same agent infrastructure.",
	core_title: "ERP core",
	core_badge: "In V1",
	core: [
		"Sales invoices and keyboard-first invoicing",
		"Accounts, collections and payments",
		"Products, stock, warehouses and counts",
		"Purchase invoices and goods receipt",
		"Bank and cash matching",
		"Journal, trial balance and VAT offset",
		"Reports and Ask",
		"Accountant export",
		"Barcode field screens",
	],
	roadmap_badge: "Roadmap",
	groups: [
		{ name: "Sales and field", items: [{ name: "Field sales", slug: "agota-plasiyer" }, { name: "Quotes", slug: "agota-teklif" }, { name: "Orders", slug: "agota-siparis" }, { name: "Dealer portal", slug: "agota-bayi" }] },
		{ name: "Stock and logistics", items: [{ name: "Warehouse", slug: "agota-depo" }, { name: "Dispatch", slug: "agota-sevk" }, { name: "StockSync", slug: "agota-stoksenk" }] },
		{ name: "Procurement", items: [{ name: "Purchasing", slug: "agota-satinal" }, { name: "Demand", slug: "agota-talep" }, { name: "Suppliers", slug: "agota-tedarikci" }, { name: "Costing", slug: "agota-maliyet" }] },
		{ name: "Finance", items: [{ name: "Bank", slug: "agota-banka" }, { name: "Collections", slug: "agota-tahsilat" }, { name: "Cheques and notes", slug: "agota-cek" }] },
		{ name: "Production", items: [{ name: "Production", slug: "agota-uretim" }, { name: "Workshop", slug: "agota-atolye" }] },
		{ name: "Accountant and approvals", items: [{ name: "Accountant", slug: "agota-musavir" }, { name: "Approvals", slug: "agota-onay" }, { name: "Payroll", slug: "agota-bordro" }] },
	],
	note: "Roadmap modules are in development and have no dates yet. Priority follows what pilot businesses need.",
};

const cta = {
	title: "Become one of the pilot businesses.",
	text: "We are taking V1 live together with a small number of businesses. No payment is taken; fill in the form and we will call you.",
	button: "Contact us",
	url: contact,
};

const homeAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 March 2027",
		title: "The ERP that never writes a line without your approval.",
		subtitle: "In AgotaSoft ERP, agents prepare the bank, e-document, collections and month-end work. You approve, and you see the effect on the ledger before anything is posted.",
		cta_primary: "Contact us for early access",
		cta_primary_url: contact,
		cta_secondary: "See the agents",
		cta_secondary_url: "#ajanlar",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP overview screen: cash, receivables, payables and pending work",
		caption: "Design preview · sample data",
		queue: {
			title: "Approval queue",
			count: "3 proposals",
			approve: "Approve",
			items: [
				{ agent: "Bank", text: "14 receipts matched to 14 invoices" },
				{ agent: "e-Doc", text: "Kuzey Ambalaj · purchase invoice entry" },
				{ agent: "Collections", text: "2nd reminder to Deniz Yapı" },
			],
		},
		ledger: {
			title: "Ledger effect",
			subtitle: "Proposed entry · posted once approved",
			account: "Account",
			debit: "Debit",
			credit: "Credit",
			lines: [
				{ code: "153.01", name: "Merchandise", debit: "72,000.00", credit: "" },
				{ code: "191.01", name: "Deductible VAT", debit: "14,400.00", credit: "" },
				{ code: "320", name: "Suppliers · Kuzey Ambalaj", debit: "", credit: "86,400.00" },
			],
			total: "Entry balanced",
		},
		ask: {
			title: "Ask",
			question: "Who paid latest this month?",
			answer: "Deniz Yapı: 23 days late on average, open balance ₺48,200. Source: account statement, 1–30 Nov.",
		},
	},
	how: {
		eyebrow: "How it works",
		title: "Move faster without giving up control",
		steps: [
			{ title: "The agent prepares", text: "When a bank transaction, an incoming invoice or a due date arrives, the right agent takes the job and drafts a proposal." },
			{ title: "You approve", text: "The proposal lands in the approval queue with its reasoning. Edit, approve or reject it." },
			{ title: "The effect is visible", text: "You see the ledger effect before posting. Every approval is logged and can be undone with a reversing entry." },
		],
	},
	agents,
	tour,
	modules,
	trust: {
		cards: [
			{ eyebrow: "For accountants", title: "Your client's month, ready for you", text: "Close checklist, pre-checks and export. Accountant notes show up on the client's screen.", link_label: "Accountant page", link: "/musavir" },
			{ eyebrow: "Security and privacy", title: "What we do, and what we have not done yet", text: "Approval principle, audit log, role permissions and data isolation between companies.", link_label: "Security page", link: "/guvenlik" },
		],
	},
	ready: {
		eyebrow: "Available today",
		title: "Our live products",
		subtitle: "While the ERP pilot runs, you can start using these products right away.",
		beta: "Beta",
		items: [
			{ name: "AgotaSoft Pre-Accounting", tagline: "Invoices, accounts and barcode sales", href: "/pre-accounting" },
			{ name: "Kârlılık.NET", tagline: "Real net profit for marketplace sellers", href: "/karlilik" },
			{ name: "QR Menu", tagline: "Table ordering and bills", href: "/adisyon-qr" },
			{ name: "Cepte Ne Var", tagline: "Spending and budget coach on WhatsApp", href: "https://ceptenevar.com", external: true },
			{ name: "Görevim Ne", tagline: "Task management from your messaging app", href: "https://gorevimne.com", external: true, beta: true },
		],
	},
	cta,
};

const erpAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 March 2027",
		title: "AI-native ERP: agents prepare, you approve.",
		subtitle: "Sales, stock, purchasing, bank and accounting in one system. Agents prepare the repetitive work; nothing is written to the ledger without your approval.",
		cta_primary: "Contact us for early access",
		cta_primary_url: contact,
		cta_secondary: "V1 scope",
		cta_secondary_url: "#kapsam",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP overview screen",
		caption: "Design preview · sample data",
	},
	scope: {
		eyebrow: "V1 scope",
		title: "What is in V1",
		subtitle: "V1 is the core that goes live with pilot businesses in March 2027. Screen design and server-side development are under way for every item below.",
		items: [
			{ icon: "fas fa-file-invoice", title: "Sales and invoicing", text: "Keyboard-first invoicing, sales returns, e-invoice status." },
			{ icon: "fas fa-address-book", title: "Accounts and collections", text: "Account cards, statements, ageing, collections and payments." },
			{ icon: "fas fa-boxes-stacked", title: "Stock and warehouse", text: "Products, variants, transfers, counts, goods receipt and dispatch." },
			{ icon: "fas fa-cart-shopping", title: "Purchasing", text: "Purchase invoices, late invoices posted to the right period." },
			{ icon: "fas fa-building-columns", title: "Bank and cash", text: "Statement import, matching rules, fee entries." },
			{ icon: "fas fa-book", title: "Accounting", text: "Journal, trial balance, VAT offset entry, period lock." },
			{ icon: "fas fa-chart-simple", title: "Reports and Ask", text: "Ready-made reports and plain-language questions on your data." },
			{ icon: "fas fa-mobile-screen", title: "Field screens", text: "Barcode goods receipt, dispatch and counts on a phone." },
		],
		edoc_note: "e-Invoice: in V1, documents are uploaded to the GİB portal manually and tracked in the ERP as \"uploaded to portal\". Integrator connection comes in a later release.",
	},
	agents,
	tour,
	modules,
	roadmap: {
		eyebrow: "Roadmap",
		title: "Where we are",
		steps: [
			{ when: "Today", title: "Core and screens", text: "Server side and V1 screens are in development; the agent infrastructure is designed." },
			{ when: "Pilot", title: "Pilot businesses", text: "Trial with real data together with a small number of businesses." },
			{ when: "March 2027", title: "V1", text: "Go-live with the core ERP and the first wave of agents." },
			{ when: "Later", title: "Modules", text: "Field sales, Warehouse, Dispatch, Purchasing and more, in the order pilots need them." },
		],
	},
	faq_title: "Frequently asked",
	faq: [
		{ q: "Can I use the ERP today?", a: "Not yet. AgotaSoft ERP is in pilot; V1 ships in March 2027. Contact us for early access." },
		{ q: "How much does it cost?", a: "Pricing will be announced after the pilot. We are not taking payments right now." },
		{ q: "Will the AI post entries for me?", a: "No. Agents prepare proposals; writing to the ledger always needs approval from an authorised person." },
		{ q: "Where is my data and who sees it?", a: "Each company's data is kept apart from the others and access is limited by role permissions. Details are on the Security page." },
		{ q: "Can I move from my current software?", a: "Moving opening balances and open items is among the V1 goals. Tell us which software you use in the form." },
	],
	cta,
};

const musavir = {
	title: "AgotaSoft ERP for accountants",
	hero: {
		badge: "Pilot · V1 March 2027",
		title: "Your client's month, ready for you.",
		subtitle: "The close agent lists the month-end work, pre-checks show errors before the period closes, and missing documents are chased with the client. You leave a note; your client sees it on their own screen.",
		cta_primary: "Join the accountant pilot",
		cta_primary_url: "/contact-us?urun=agota-musavir#demo",
		image: "/images/ai/musavir.png",
		image_alt: "Accountant screen: client period status, pre-checks and notes",
		caption: "Design preview · sample data",
	},
	features_eyebrow: "What is included",
	features_title: "Organise month-end as a whole, not piece by piece.",
	features: [
		{ icon: "fas fa-list-check", title: "Close checklist", text: "Reconciliation, bank matching, FX revaluation and VAT check status on one list.", status: "In V1" },
		{ icon: "fas fa-magnifying-glass", title: "Pre-checks", text: "Entries without an account, missing attachments and unbalanced entries are listed before the period closes.", status: "In V1" },
		{ icon: "fas fa-comment-dots", title: "Accountant notes", text: "Leave a note on an entry or a period; your client sees and answers it.", status: "In V1" },
		{ icon: "fas fa-file-export", title: "Export", text: "The journal is exported as a file in a generic format; no file is produced for an unbalanced entry.", status: "In V1" },
		{ icon: "fas fa-paper-plane", title: "Missing document reminders", text: "The close agent lists missing documents and sends reminders to the client with your approval.", status: "In development" },
		{ icon: "fas fa-right-left", title: "Luca, Logo, Mikro formats", text: "Direct export to your target software. We are waiting for real import samples.", status: "Coming soon" },
		{ icon: "fas fa-table-cells", title: "Multi-client board", text: "Period status, pre-check errors and open notes for all your clients on one screen.", status: "Roadmap" },
		{ icon: "fas fa-lock", title: "Filing lock", text: "A period the accountant has locked cannot be reopened without their approval and a reason.", status: "Roadmap" },
	],
	access: {
		title: "Who can see accountant data",
		text: "Pre-check results and accountant notes are visible only to the owner, admin, accountant and advisor roles. They are hidden from sales and purchasing users.",
	},
	sample: {
		title: "Help us with a sample file",
		text: "A real file you import into Luca, Logo or Mikro lets us build the export format correctly. A sample without personal data is enough.",
		button: "Contact us",
		url: "/contact-us?urun=agota-musavir#demo",
	},
	cta: {
		title: "Join the accountant pilot.",
		text: "Try V1 with one of your clients. No payment is taken.",
		button: "Contact us",
		url: "/contact-us?urun=agota-musavir#demo",
	},
};

const guvenlik = {
	title: "Security and privacy",
	hero: {
		badge: "Security",
		title: "Trust by design, not by claim.",
		subtitle: "We state plainly how AgotaSoft ERP protects your data, and what we have not done yet.",
	},
	principles_title: "How it is designed",
	principles: [
		{ icon: "fas fa-user-check", title: "No posting without approval", text: "AI proposals are never written to the ledger without approval from an authorised person. Automatic actions are off by default." },
		{ icon: "fas fa-link", title: "Tamper-evident audit log", text: "Every action is recorded with who did it and when. Records are protected by a hash chain, so later changes are detectable." },
		{ icon: "fas fa-book", title: "Posted entries do not change", text: "Posted journal entries are not edited or deleted; corrections are made with a reversing entry. A closed period is not reopened without a reason." },
		{ icon: "fas fa-user-shield", title: "Role permissions", text: "Each user sees only the screens and actions their role allows. Sensitive permissions are never granted implicitly." },
		{ icon: "fas fa-layer-group", title: "Isolation between companies", text: "Each organisation's data lives in its own schema with row-level security. Isolation tests run automatically on every change." },
		{ icon: "fas fa-eye-slash", title: "Data sent to AI", text: "Personal data is masked before it is sent to a model. AI features stay off until the legal review of the model provider and cross-border transfer is complete." },
	],
	kvkk: {
		title: "KVKK (Turkish data protection law)",
		text: "The data controller, purposes of processing and your rights are set out in the Privacy Policy. An ERP-specific notice will be published before the pilot starts.",
		link_label: "Privacy Policy",
		link: "/privacy-policy",
	},
	todo: {
		title: "What we have not done yet",
		items: [
			"An independent penetration test will be done before V1.",
			"A backup and restore drill will be completed before go-live.",
			"We hold no security certification, and we do not claim one.",
		],
	},
	cta: {
		title: "Have a question?",
		text: "Send us your security and data processing questions and we will answer.",
		button: "Contact us",
		url: "/contact-us?urun=erp#demo",
	},
};

export default { home_ai: homeAi, erp_ai: erpAi, musavir, guvenlik };
