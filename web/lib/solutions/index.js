import catalogTr from "./catalog.tr.json";
import catalogEn from "./catalog.en.json";
import catalogRu from "./catalog.ru.json";
import catalogUz from "./catalog.uz.json";
import catalogTk from "./catalog.tk.json";
import { DEFAULT_LOCALE, withLocale } from "@/lib/i18n/config";

// Light catalog (names, icons, taglines) — safe to ship to the client in the header.
// Long-form product copy lives in details.*.json and is only read by server pages.
const CATALOGS = { tr: catalogTr, en: catalogEn, ru: catalogRu, uz: catalogUz, tk: catalogTk };

export const GROUP_ORDER = ["core", "functions", "industries", "ecosystem"];

export function getCatalog(locale) {
	return CATALOGS[locale] || CATALOGS[DEFAULT_LOCALE];
}

// What the menu and /solutions list: only products that exist today (live) and the ERP pilot.
// Products in development keep their detail pages but are not listed (no "Yakında" pile).
const VISIBLE = {};
export function getVisibleCatalog(locale) {
	const key = CATALOGS[locale] ? locale : DEFAULT_LOCALE;
	if (!VISIBLE[key]) {
		const catalog = CATALOGS[key];
		VISIBLE[key] = {
			...catalog,
			categories: catalog.categories
				.map((category) => ({ ...category, products: category.products.filter((product) => product.status !== "soon") }))
				.filter((category) => category.products.length),
		};
	}
	return VISIBLE[key];
}

export function productCount(catalog) {
	return catalog.categories.reduce((sum, category) => sum + category.products.length, 0);
}

export function findProduct(catalog, slug) {
	for (const category of catalog.categories) {
		const product = category.products.find((item) => item.slug === slug);
		if (product) return { product, category };
	}
	return null;
}

// Products that already have their own page link there; the rest get /solutions/<slug>.
export function productHref(product, prefix) {
	return withLocale(product.href || `/solutions/${product.slug}`, prefix);
}

// Own-page products still in development (/crm, /lms, /mobil-barkod): kept off menus and footers.
const UNLISTED_PATHS = new Set(
	catalogTr.categories.flatMap((category) =>
		category.products.filter((product) => product.status === "soon" && product.href?.startsWith("/")).map((product) => product.href),
	),
);
export function isUnlistedPath(url) {
	const path = `/${String(url || "").replace(/^\/+|\/+$/g, "")}`;
	return UNLISTED_PATHS.has(path);
}

export function detailSlugs({ listedOnly = false } = {}) {
	return CATALOGS[DEFAULT_LOCALE].categories.flatMap((category) =>
		category.products.filter((product) => !product.href && (!listedOnly || product.status !== "soon")).map((product) => product.slug),
	);
}

export function groupedCategories(catalog) {
	return GROUP_ORDER.map((group) => ({
		group,
		label: catalog.ui.groups[group],
		categories: catalog.categories.filter((category) => category.group === group),
	})).filter((entry) => entry.categories.length);
}

// Honest status label for a catalog product: "Pilot", "Yakında" or "ERP modülü · Yakında"; null when live.
export function statusLabel(product, ui) {
	if (product.status === "pilot") return ui.pilot || "Pilot";
	if (product.status !== "soon") return null;
	return product.module && ui.module ? `${ui.module} · ${ui.soon}` : ui.soon;
}

export function fill(template, values) {
	return String(template || "").replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
}

export function isSolutionsNavItem(item) {
	return Boolean(item?.submenu?.some((sub) => sub.url === "service" || sub.url === "solutions"));
}
