"use client";

import Link from "next/link";
import { useCms } from "@/hooks/useCms";
import { useLocalePrefix } from "@/hooks/useLocale";

// Shared inner-page header: small breadcrumb, large title and an optional one-line intro.
function BreadCrumb({ title, subtitle }) {
	const cms = useCms();
	const prefix = useLocalePrefix();
	const homeLabel = cms.nav?.[0]?.title || "Anasayfa";
	return (
		<div className="agf-page-head">
			<div className="agf-container">
				<nav className="agf-crumb" aria-label="Breadcrumb">
					<Link href={prefix || "/"}>{homeLabel}</Link>
					<i className="fas fa-chevron-right" style={{ fontSize: "10px" }} aria-hidden="true"></i>
					<span aria-current="page">{title}</span>
				</nav>
				<h1 className="agf-headline">{title}</h1>
				{subtitle ? <p className="agf-page-sub">{subtitle}</p> : null}
			</div>
		</div>
	);
}

export default BreadCrumb;
