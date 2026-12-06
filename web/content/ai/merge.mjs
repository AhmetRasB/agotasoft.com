// Writes the AI-native page content and the honesty fixes into the CMS defaults and the
// published site*.json copies. Run from the repo root:  node <this> .
import fs from "node:fs";
import path from "node:path";
import tr from "./tr.mjs";
import en from "./en.mjs";
import ru from "./ru.mjs";
import uz from "./uz.mjs";
import tk from "./tk.mjs";
import * as legalTr from "./legal.tr.mjs";
import { scopeTable } from "./scope.mjs";

const root = path.resolve(process.argv[2] || ".");

// Inner pages (AiBlocks) and the FAQ collection, per locale, when the file exists.
const INNER = {};
for (const loc of ["tr", "en", "ru", "uz", "tk"]) {
	const file = new URL(`./pages.${loc}.mjs`, import.meta.url);
	if (fs.existsSync(file)) INNER[loc] = await import(file);
}
const TR_MAP = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
const slugify = (text) =>
	String(text)
		.toLocaleLowerCase("tr")
		.replace(/[çğıöşüâîû]/g, (c) => TR_MAP[c])
		.normalize("NFKD")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 80);
const CONTENT = { tr, en, ru, uz, tk };

const PORTFOLIO = {
	tr: {
		label: "Özel yazılım projesi",
		"ronex-tekstil": { category_label: "Özel yazılım projesi · Cari, stok ve barkodlu satış", overview: "Ronex Tekstil için cari hesap takibi, stok ve barkodlu satış süreçlerini yöneten özel bir uygulama geliştirdik ve işletiyoruz. Bu proje AgotaSoft ERP değildir." },
		"simad-brode": { category_label: "Özel yazılım projesi · Kartela ve teklif talebi sitesi", overview: "Şimad Brode için ürün kartelasını sergileyen ve teklif talebi toplayan bir web sitesi geliştirdik. Bu proje AgotaSoft ERP değildir." },
		"ozsim-iplik": { category_label: "Özel yazılım projesi · E-ticaret dönüşümü" },
	},
	en: {
		label: "Custom software project",
		"ronex-tekstil": { category_label: "Custom software project · Accounts, stock and barcode sales", overview: "We built and run a custom application for Ronex Tekstil that handles customer accounts, stock and barcode sales. This project is not AgotaSoft ERP." },
		"simad-brode": { category_label: "Custom software project · Swatch catalogue and quote request site", overview: "We built a website for Şimad Brode that presents its swatch catalogue and collects quote requests. This project is not AgotaSoft ERP." },
		"ozsim-iplik": { category_label: "Custom software project · E-commerce transformation" },
	},
	ru: {
		label: "Индивидуальный программный проект",
		"ronex-tekstil": { category_label: "Индивидуальный программный проект · Расчёты, склад и продажи по штрихкоду", overview: "Для Ronex Tekstil мы разработали и поддерживаем отдельное приложение для учёта расчётов с контрагентами, склада и продаж по штрихкоду. Это не AgotaSoft ERP." },
		"simad-brode": { category_label: "Индивидуальный программный проект · Сайт с каталогом и запросом предложения", overview: "Для Şimad Brode мы сделали сайт с каталогом образцов и формой запроса коммерческого предложения. Это не AgotaSoft ERP." },
		"ozsim-iplik": {},
	},
	uz: {
		label: "Maxsus dasturiy loyiha",
		"ronex-tekstil": { category_label: "Maxsus dasturiy loyiha · Hisob-kitob, ombor va shtrix-kodli savdo", overview: "Ronex Tekstil uchun kontragent hisob-kitoblari, ombor va shtrix-kod orqali sotuvni yurituvchi maxsus ilova ishlab chiqdik va qo'llab-quvvatlaymiz. Bu AgotaSoft ERP emas." },
		"simad-brode": { category_label: "Maxsus dasturiy loyiha · Katalog va taklif so'rovi sayti", overview: "Şimad Brode uchun namunalar katalogi va tijorat taklifi so'rovi shakli bo'lgan veb-sayt yaratdik. Bu AgotaSoft ERP emas." },
		"ozsim-iplik": {},
	},
	tk: {
		label: "Ýörite programma taslamasy",
		"ronex-tekstil": { category_label: "Ýörite programma taslamasy · Hasaplaşyk, ammar we ştrih-kod satuwy", overview: "Ronex Tekstil üçin hasaplaşyklary, ammary we ştrih-kod bilen satuwy dolandyrýan ýörite programma döretdik we goldaýarys. Bu AgotaSoft ERP däl." },
		"simad-brode": { category_label: "Ýörite programma taslamasy · Katalog we teklip sorag sahypasy", overview: "Şimad Brode üçin nusgalar katalogy we teklip soraýyş görnüşli web sahypa döretdik. Bu AgotaSoft ERP däl." },
		"ozsim-iplik": {},
	},
};

const SETTINGS = {
	tr: { header_cta: "İletişime geçin" },
	en: { header_cta: "Contact us" },
	ru: { header_cta: "Связаться с нами" },
	uz: { header_cta: "Bog'lanish" },
	tk: { header_cta: "Habarlaşmak" },
};

const FOOTER = {
	tr: {
		kvkk_label: "KVKK Aydınlatma Metni",
		kvkk_url: "/kvkk",
		refund_label: "İade ve İptal",
		refund_url: "/iade-ve-iptal",
		about: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiriyor. ERP pilot aşamasında; V1 Mart 2027'de.",
		about_alt: "AgotaSoft ERP'de ajanlar hazırlar, siz onaylarsınız. Yan ürünlerimiz aynı ERP'nin modülleridir.",
	},
	en: {
		kvkk_label: "KVKK Privacy Notice",
		kvkk_url: "/kvkk",
		refund_label: "Refunds & Cancellation",
		refund_url: "/iade-ve-iptal",
		about: "AgotaSoft builds an AI-native ERP for Turkish SMEs. The ERP is in pilot; V1 ships in March 2027.",
		about_alt: "In AgotaSoft ERP, agents prepare and you approve. Our side products are modules of the same ERP.",
	},
	ru: {
		kvkk_label: "Уведомление KVKK",
		kvkk_url: "/kvkk",
		refund_label: "Возврат и отмена",
		refund_url: "/iade-ve-iptal",
		about: "AgotaSoft разрабатывает AI-native ERP для малого и среднего бизнеса в Турции. ERP на этапе пилота; V1 выйдет в марте 2027 года.",
		about_alt: "В AgotaSoft ERP агенты готовят, вы утверждаете. Наши отдельные продукты — модули той же ERP.",
	},
	uz: {
		kvkk_label: "KVKK bildirishnomasi",
		kvkk_url: "/kvkk",
		refund_label: "Qaytarish va bekor qilish",
		refund_url: "/iade-ve-iptal",
		about: "AgotaSoft Turkiyadagi kichik va o'rta biznes uchun AI-native ERP ishlab chiqmoqda. ERP pilot bosqichida; V1 2027-yil martida chiqadi.",
		about_alt: "AgotaSoft ERP'da agentlar tayyorlaydi, siz tasdiqlaysiz. Alohida mahsulotlarimiz shu ERP modullaridir.",
	},
	tk: {
		kvkk_label: "KVKK habarnamasy",
		kvkk_url: "/kvkk",
		refund_label: "Gaýtarmak we ýatyrmak",
		refund_url: "/iade-ve-iptal",
		about: "AgotaSoft Türkiýedäki kiçi we orta kärhanalar üçin AI esasly ERP döredýär. ERP pilot tapgyrynda; V1 2027-nji ýylyň mart aýynda çykar.",
		about_alt: "AgotaSoft ERP-de agentler taýýarlaýar, siz tassyklaýarsyňyz. Aýratyn önümlerimiz şol bir ERP-iň modullarydyr.",
	},
};

const FAQ_DEMO = {
	tr: { match: /demo/i, answer: "Yayındaki ürünlerimizin çoğunda ücretsiz demo ya da deneme var; süre ürüne göre değişir. AgotaSoft ERP pilot aşamasında: pilota başvurmak için formu doldurun. Şu an ödeme almıyoruz." },
	en: { match: /demo/i, answer: "Most of our live products offer a free demo or trial; the length depends on the product. AgotaSoft ERP is in pilot: fill in the form to apply. We are not taking payments right now." },
};

const CONTACT = {
	tr: { form_title: "İletişim formu", form_intro: "Formu doldurun, en kısa sürede size dönelim. Ödeme almıyoruz; fiyat ve pilot sorularınızı da buradan iletebilirsiniz." },
	en: { form_title: "Contact form", form_intro: "Fill in the form and we will get back to you shortly. We are not taking payments; you can also ask about pricing and the pilot here." },
	ru: { form_title: "Форма обратной связи", form_intro: "Заполните форму, и мы скоро свяжемся с вами. Мы не принимаем оплату; здесь же можно спросить о ценах и раннем доступе." },
	uz: { form_title: "Aloqa shakli", form_intro: "Shaklni to'ldiring, tez orada siz bilan bog'lanamiz. Biz to'lov qabul qilmayapmiz; narxlar va erta kirish haqida ham shu yerda so'rashingiz mumkin." },
	tk: { form_title: "Habarlaşma formy", form_intro: "Formy dolduryň, gysga wagtda size jogap bereris. Häzir töleg kabul etmeýäris; bahalar we irki elýeterlilik barada hem şu ýerden sorap bilersiňiz." },
};

// Headline copy of the team, portfolio and contact pages (DB-backed pages entries for TR).
const PAGE_TEXT = {
	tr: {
		team: { hero_title: "AgotaSoft'u geliştiren ekip", hero_subtitle: "İki kurucu ortaklı küçük bir ekibiz. Ürünleri kendimiz tasarlıyor, yazıyor ve destekliyoruz." },
		portfolio: { hero_title: "Müşterilerimiz için yaptığımız projeler", hero_subtitle: "Bunlar özel yazılım projeleridir; AgotaSoft ERP kurulumu değildir.", more_label: "Projeyi incele" },
		contact: { hero_subtitle: "Ürünlerimiz, ERP pilotu ya da bir proje için yazın.", quick_title: "Diğer yollar", quick_subtitle: "Form yerine doğrudan ulaşmak isterseniz." },
	},
	en: {
		team: { hero_title: "The team building AgotaSoft", hero_subtitle: "We are a small team of two co-founders. We design, build and support our products ourselves." },
		portfolio: { hero_title: "Projects we built for our clients", hero_subtitle: "These are custom software projects, not AgotaSoft ERP installations.", more_label: "View project" },
		contact: { hero_subtitle: "Write to us about our products, the ERP pilot or a project.", quick_title: "Other ways", quick_subtitle: "If you would rather reach us directly than use the form." },
	},
	ru: {
		team: { hero_title: "Команда, которая делает AgotaSoft", hero_subtitle: "Мы небольшая команда из двух сооснователей. Сами проектируем, разрабатываем и поддерживаем наши продукты." },
		portfolio: { hero_title: "Проекты, сделанные для наших клиентов", hero_subtitle: "Это проекты заказной разработки, а не внедрения AgotaSoft ERP.", more_label: "Подробнее о проекте" },
		contact: { hero_subtitle: "Напишите нам о продуктах, раннем доступе или проекте.", quick_title: "Другие способы", quick_subtitle: "Если удобнее связаться напрямую, а не через форму." },
	},
	uz: {
		team: { hero_title: "AgotaSoft'ni yaratayotgan jamoa", hero_subtitle: "Biz ikki hammuassisdan iborat kichik jamoamiz. Mahsulotlarni o'zimiz loyihalaymiz, yozamiz va qo'llab-quvvatlaymiz." },
		portfolio: { hero_title: "Mijozlarimiz uchun qilgan loyihalarimiz", hero_subtitle: "Bular buyurtma asosidagi dasturiy loyihalar, AgotaSoft ERP o'rnatilishi emas.", more_label: "Loyihani ko'rish" },
		contact: { hero_subtitle: "Mahsulotlarimiz, erta kirish yoki loyiha haqida yozing.", quick_title: "Boshqa yo'llar", quick_subtitle: "Shakl o'rniga to'g'ridan-to'g'ri bog'lanmoqchi bo'lsangiz." },
	},
	tk: {
		team: { hero_title: "AgotaSoft-y döredýän topar", hero_subtitle: "Biz iki esaslandyryjydan ybarat kiçi topar. Önümleri özümiz taslaýarys, ýazýarys we goldaýarys." },
		portfolio: { hero_title: "Müşderilerimiz üçin eden taslamalarymyz", hero_subtitle: "Bular sargyt boýunça programma taslamalary, AgotaSoft ERP gurnalmasy däl.", more_label: "Taslamany görmek" },
		contact: { hero_subtitle: "Önümlerimiz, irki elýeterlilik ýa-da taslama barada ýazyň.", quick_title: "Beýleki ýollar", quick_subtitle: "Formuň ýerine göni habarlaşmak isleseňiz." },
	},
};

// CmsSeo overrides document.title on the client from these records (published from the DB, TR only).
const SEO = {
	tr: {
		"/": {
			title: "AgotaSoft ERP | Onaysız tek satır yazmayan AI-native ERP",
			description: "AgotaSoft ERP'de ajanlar banka, e-belge, tahsilat ve ay sonu işini hazırlar; siz onaylarsınız. Pilot aşamasında, V1 Mart 2027.",
			keywords: "AI-native ERP, ajan, muhasebe, e-fatura, banka mutabakatı, ön muhasebe, KOBİ, AgotaSoft",
			og_title: "AgotaSoft ERP: onaysız tek satır yazmayan ERP",
			og_description: "Ajanlar hazırlar, siz onaylarsınız. Deftere etkisini kaydetmeden önce görürsünüz. Pilot · V1 Mart 2027.",
		},
		"/erp": {
			title: "AgotaSoft ERP | AI-native ERP: ajanlar hazırlar, siz onaylarsınız",
			description: "Satış, stok, alış, banka ve muhasebe tek sistemde; tekrarlayan işi ajanlar hazırlar. V1 kapsamı, ekranlar ve yol haritası. Pilot · V1 Mart 2027.",
			keywords: "AI-native ERP, AgotaSoft ERP, muhasebe ajanı, banka mutabakatı, e-belge, ay sonu kapanış",
		},
		"/contact-us": {
			title: "AgotaSoft İletişim | Bize ulaşın",
			description: "Ürünlerimiz, erken erişim ya da projeleriniz için bizimle iletişime geçin.",
		},
		"/about-us": {
			title: "Hakkımızda | AgotaSoft",
			description: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiren iki kişilik bir ekip. Ne yaptığımız, nasıl çalıştığımız ve bugün yayında olan ürünlerimiz.",
			keywords: "AgotaSoft, hakkımızda, AI-native ERP, yazılım ekibi",
		},
		"/service": {
			title: "Çözümlerimiz | AgotaSoft ERP, modüller ve hazır ürünler",
			description: "AgotaSoft ERP çekirdeği, yakında gelecek modüller, bugün kullanılabilen hazır ürünler ve özel yazılım hizmeti.",
			keywords: "AgotaSoft ERP, ERP modülleri, ön muhasebe, QR menü, özel yazılım",
		},
		"/crm": {
			title: "AgotaSoft CRM | Yakında: ERP ile aynı veride müşteri ve satış",
			description: "Müşteri, fırsat ve satış hattını ERP'deki cari kartla aynı veride tutmak için tasarlanan AgotaSoft CRM. Yakında; bekleme listesi açık.",
			keywords: "CRM, müşteri yönetimi, satış hattı, AgotaSoft CRM",
		},
		"/lms": {
			title: "AgotaSoft LMS | Yakında: kurumsal eğitim ve sınav",
			description: "Ders, sınav, eğitim planı ve ilerleme raporlarını bir araya getirecek AgotaSoft LMS. Yakında; bekleme listesi açık.",
			keywords: "LMS, kurumsal eğitim, online sınav, AgotaSoft LMS",
		},
		"/faq": {
			title: "Sıkça Sorulan Sorular | AgotaSoft",
			description: "AgotaSoft ERP'nin durumu, verilerin korunması, yayındaki ürünler, geçiş ve destek hakkında kısa ve açık cevaplar.",
		},
		"/team": {
			title: "Ekibimiz | AgotaSoft",
			description: "AgotaSoft'u geliştiren ekip.",
		},
		"/portfolio": {
			title: "Referanslar | AgotaSoft",
			description: "Müşterilerimiz için geliştirdiğimiz özel yazılım projeleri. Bunlar AgotaSoft ERP kurulumu değildir.",
		},
		"/pricing": {
			title: "Fiyatlandırma | AgotaSoft",
			description: "Yayındaki hazır ürünlerin başlangıç fiyatları. AgotaSoft ERP pilot aşamasında; fiyatı pilottan sonra açıklanacak. Online ödeme alınmaz.",
			keywords: "AgotaSoft fiyat, ön muhasebe fiyat, ERP pilot",
		},
	},
};

function apply(data, locale, withContent) {
	const seoFix = SEO[locale];
	if (seoFix && data.seo) for (const [p, fix] of Object.entries(seoFix)) if (data.seo[p]) Object.assign(data.seo[p], fix);
	const faqFix = FAQ_DEMO[locale];
	if (faqFix) {
		for (const item of data.faq || []) if (faqFix.match.test(item.question || "")) item.answer = faqFix.answer;
		for (const col of Object.values(data.faq_columns || {})) for (const item of col || []) if (faqFix.match.test(item.question || "")) item.answer = faqFix.answer;
	}
	if (CONTACT[locale] && data.pages?.contact) Object.assign(data.pages.contact, CONTACT[locale]);
	for (const [slug, fix] of Object.entries(PAGE_TEXT[locale] || {})) if (data.pages?.[slug]) Object.assign(data.pages[slug], fix);
	// References and the team page are hidden for now (Ahmet, 2026-12-06: references come back at
	// 10-20 projects).
	const notPortfolio = (link) => !/(^|\/)(portfolio|team)(\/|$)/.test(link?.url || "");
	if (Array.isArray(data.nav)) data.nav = data.nav.filter(notPortfolio);
	if (Array.isArray(data.footer?.col1_links)) data.footer.col1_links = data.footer.col1_links.filter(notPortfolio);
	const content = CONTENT[locale];
	if (content) {
		data.pages = data.pages || {};
		// New page content ships only in the defaults; published JSON keeps just the DB-backed keys.
		if (withContent) for (const [slug, page] of Object.entries(content)) data.pages[slug] = page;
		if (withContent && data.pages.erp_ai) data.pages.erp_ai.scope_table = scopeTable(locale);
		// The old ERP page image was a copy of another project's UI (Brain erp #18).
		if (data.pages.erp) {
			data.pages.erp.hero_image = "/images/ai/genel-bakis.png";
			data.pages.erp.showcase_image = "/images/ai/gelen-kutusu.png";
		}
	}
	const inner = INNER[locale];
	if (inner) {
		if (withContent) for (const [slug, page] of Object.entries(inner.pages)) data.pages[slug] = page;
		// The FAQ is a CMS collection; keep ids stable per question text. Non-Latin questions fall back to the TR slug.
		const trFaq = INNER.tr?.faq || [];
		data.faq = inner.faq.map((item, i) => {
			const slug = slugify(trFaq[i]?.question || item.question) || `faq-${i + 1}`;
			return { question: item.question, answer: item.answer, column: item.column, title: item.question, slug, id: slug };
		});
	}
	const pf = PORTFOLIO[locale];
	for (const item of data.portfolio || []) {
		const fix = pf[item.slug];
		if (!fix) continue;
		Object.assign(item, fix);
		item.services = pf.label;
		if (item.mix_class === "erp") item.mix_class = "ozel";
	}
	if (SETTINGS[locale]) data.settings = { ...data.settings, ...SETTINGS[locale] };
	if (FOOTER[locale]) data.footer = { ...data.footer, ...FOOTER[locale] };
	// Legal pages are Turkish only. KVKK and refund pages ship in the defaults; the cookie policy
	// is a DB-backed page, so it is also written to the published JSON (SQL keeps the DB in step).
	if (locale === "tr") {
		data.pages = data.pages || {};
		if (withContent) {
			data.pages.kvkk = legalTr.kvkk;
			data.pages.refund = legalTr.refund;
		}
		data.pages.cookies = legalTr.cookies;
	}
	return data;
}

function rewrite(file, locale, withContent = false) {
	const full = path.join(root, file);
	if (!fs.existsSync(full)) return;
	const data = apply(JSON.parse(fs.readFileSync(full, "utf8")), locale, withContent);
	fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`);
	console.log("updated", file);
}

for (const locale of ["tr", "en", "ru", "uz", "tk"]) {
	const suffix = locale === "tr" ? "" : `.${locale}`;
	rewrite(`web/lib/cms/defaults${suffix}.json`, locale, true);
	rewrite(`web/public/data/site${suffix}.json`, locale);
	rewrite(`data/site${suffix}.json`, locale);
}
