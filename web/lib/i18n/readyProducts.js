// "Ready products" on the pricing page: self-service products with public prices.
// Names, icons, taglines and links come from the solutions catalog; only prices and wording live here.
export const READY_PRODUCTS = [
	{ slug: "karlilik", price: { from: 499, to: 3499, cur: "₺", per: "month" } },
	{ slug: "cepte-ne-var", price: { from: 1490, to: 2990, cur: "TL", per: "year" } },
	{ slug: "gorevim-ne", price: { from: 199, cur: "TL", per: "userMonth" } },
	{ slug: "agota-randevu", price: { from: 399, to: 899, cur: "TL", per: "month" } },
	// +VAT, "from" price; the platform products below are not on sale yet: no price, contact only
	{ slug: "on-muhasebe", price: { from: 590, cur: "₺", per: "month", fromLabel: true, vat: true } },
	{ slug: "erp", noPrice: true },
	{ slug: "crm", noPrice: true },
	{ slug: "lms", noPrice: true },
];

// Package groups whose product is not on sale yet (pilot or coming soon): the CMS packages are
// not shown, only a "price announced later · contact us" note (contact_only standard, Brain #1882).
export const NOT_ON_SALE_GROUPS = ["all", "erp", "crm", "lms"];

export const READY_COPY = {
	tr: { from: "Başlangıç", vat: "+ KDV", waitlist: "Yakında · bekleme listesi", join: "Bekleme listesine katıl", title: "Hazır Ürünler", subtitle: "Hemen kullanmaya başlayabileceğiniz, fiyatı açık ürünlerimiz.", cta: "Ürünü incele", units: { month: "ay", year: "yıl", userMonth: "kullanıcı / ay" }, contact: "İletişime geçin", noPrice: "Fiyat daha sonra açıklanacak", noticeTitle: "ERP pilot aşamasında; CRM ve LMS yakında", noticeText: "Bu ürünler için fiyat henüz açıklanmadı ve ödeme almıyoruz. İhtiyacınızı yazın, erken erişim ve fiyat geldiğinde size dönelim." },
	en: { from: "From", vat: "+ VAT", waitlist: "Coming soon · waiting list", join: "Join the waiting list", title: "Ready-to-use Products", subtitle: "Products you can start using right away, with public prices.", cta: "View product", units: { month: "month", year: "year", userMonth: "user / month" }, contact: "Contact us", noPrice: "Price to be announced", noticeTitle: "The ERP is in pilot; CRM and LMS are coming soon", noticeText: "Prices for these products are not announced yet and we are not taking payments. Tell us what you need and we will get back to you about early access and pricing." },
	ru: { from: "От", vat: "+ НДС", waitlist: "Скоро · список ожидания", join: "Встать в список ожидания", title: "Готовые продукты", subtitle: "Продукты с открытыми ценами, которыми можно пользоваться сразу.", cta: "Подробнее", units: { month: "мес.", year: "год", userMonth: "польз. / мес." }, contact: "Связаться с нами", noPrice: "Цена будет объявлена позже", noticeTitle: "ERP в пилотном режиме; CRM и LMS скоро", noticeText: "Цены на эти продукты ещё не объявлены, оплату мы не принимаем. Опишите ваши задачи, и мы свяжемся с вами." },
	uz: { from: "Dan", vat: "+ QQS", waitlist: "Tez orada · kutish ro'yxati", join: "Kutish ro'yxatiga yozilish", title: "Tayyor mahsulotlar", subtitle: "Narxi ochiq, darhol foydalanishni boshlash mumkin bo'lgan mahsulotlar.", cta: "Mahsulotni ko'rish", units: { month: "oy", year: "yil", userMonth: "foydalanuvchi / oy" }, contact: "Biz bilan bog'laning", noPrice: "Narx keyinroq e'lon qilinadi", noticeTitle: "ERP sinov bosqichida; CRM va LMS tez orada", noticeText: "Bu mahsulotlar narxi hali e'lon qilinmagan, to'lov qabul qilmaymiz. Ehtiyojingizni yozing, siz bilan bog'lanamiz." },
	tk: { from: "Başlap", vat: "+ KDS", waitlist: "Ýakynda · garaşma sanawy", join: "Garaşma sanawyna goşulmak", title: "Taýýar önümler", subtitle: "Bahasy açyk, derrew ulanyp boljak önümler.", cta: "Önümi görmek", units: { month: "aý", year: "ýyl", userMonth: "ulanyjy / aý" }, contact: "Biz bilen habarlaşyň", noPrice: "Bahasy soňra yglan ediler", noticeTitle: "ERP synag tapgyrynda; CRM we LMS ýakynda", noticeText: "Bu önümleriň bahasy entek yglan edilmedi we töleg kabul edemizok. Islegiňizi ýazyň, size jogap bereris." },
};

function number(n, locale) {
	return new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US").format(n).replace(/,/g, locale === "tr" || locale === "ru" ? "." : ",");
}

export function formatPrice(price, unit, locale) {
	const copy = READY_COPY[locale] || READY_COPY.tr;
	const range = price.to ? `${number(price.from, locale)} – ${number(price.to, locale)}` : number(price.from, locale);
	const text = price.cur === "₺" ? `₺${range} / ${unit}` : `${range} ${price.cur} / ${unit}`;
	return `${price.fromLabel ? `${copy.from} ` : ""}${text}${price.vat ? ` ${copy.vat}` : ""}`;
}
