// TK (Turkmen, Latin) content for the inner pages rendered by components/ai/AiBlocks.jsx.
// Rule: only what exists is described as existing; everything else carries pilot / ýakynda / meýilleşdirilýär.
const contact = (slug) => `/contact-us?urun=${slug}#demo`;

const soonAside = (extra = []) => [
	{ label: "Ýagdaýy", value: "Ýakynda" },
	{ label: "Senesi", value: "Entek belli däl" },
	...extra,
	{ label: "Bahasy", value: "Yglan edilmedi; häzir töleg almaýarys" },
];

export const pages = {
	about_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Stambul · iki esaslandyryjy",
				title: "Gaýtalanýan işi agentlere, karary adama goýýan ERP döredýäris",
				subtitle: "AgotaSoft Türkiýäniň kiçi we orta kärhanalary üçin AI esasly ERP işläp düzýän iki adamlyk topar. Goşmaça önümlerimizi şol bir ERP-niň modullary hökmünde taslaýarys; olaryň käbiri eýýäm elýeterli.",
				cta_primary: "Biz bilen habarlaşyň",
				cta_primary_url: "/contact-us",
				cta_secondary: "Topar bilen tanyşyň",
				cta_secondary_url: "/team",
			},
			{
				type: "facts",
				eyebrow: "Gysgaça",
				title: "AgotaSoft barada bilmeli zatlar",
				rows: [
					{ label: "Ýerleşýän ýeri", value: "Stambul, Üsküdar" },
					{ label: "Topar", value: "Iki adam: esaslandyryjy we esaslandyryjy hyzmatdaş" },
					{ label: "Esasy önüm", value: "AgotaSoft ERP · pilot tapgyrynda, V1 Mart 2027" },
					{ label: "Elýeterli önümler", value: "Ön Muhasebe, Kârlılık.NET, QR Menü, Cepte Ne Var, Görevim Ne (beta), Planlayalim" },
					{ label: "Ýakynda", value: "CRM, LMS, Mobil ştrih-kod ulgamy we ERP modullary" },
					{ label: "Salgylanmalar", value: "Üç sany ýörite programma taslamasy (AgotaSoft ERP däl)" },
					{ label: "Töleg", value: "Häzir töleg almaýarys" },
				],
			},
			{
				type: "features",
				eyebrow: "Nähili işleýäris",
				title: "Dört düzgün",
				soft: true,
				items: [
					{ icon: "fas fa-user-check", title: "Ilki tassyklama", text: "Agentler taýýarlaýar, ygtyýarly adam tassyklaýar. Tassyklamasyz bir setir hem ýazylmaýar." },
					{ icon: "fas fa-scale-balanced", title: "Bar zady ýazýarys", text: "Saýtda diňe işleýän zady beýan edýäris. Işlenip düzülýänler pilot, ýakynda ýa-da ýol kartasy belgisi bilen görkezilýär." },
					{ icon: "fas fa-comments", title: "Göni aragatnaşyk", text: "Arada satuw topary ýok; soraglaryňyza esaslandyryjylar jogap berýär." },
					{ icon: "fas fa-cubes", title: "Bir özen", text: "Dargynyk programmalaryň ýerine bir ERP we onuň modullary: umumy maglumat, umumy hukuklar, bir giriş." },
				],
			},
			{
				type: "list",
				title: "Gatnaşýan startap maksatnamalarymyz",
				text: "Bu maksatnamalara gatnaşmak önümlerimiziň tassyklanandygyny ýa-da hyzmatdaşlygyň baglaşylandygyny aňlatmaýar.",
				items: ["Claude for Startups (Anthropic)", "ElevenLabs", "Cloudflare for Startups", "AWS (ýakynda)"],
			},
			{
				type: "links",
				eyebrow: "Dowamy",
				title: "Has ýakyndan serediň",
				items: [
					{ eyebrow: "Önüm", title: "AgotaSoft ERP", text: "V1-iň çägi, agentler, ekranlar we ýol kartasy.", url: "/erp", link_label: "ERP sahypasy" },
					{ eyebrow: "Ynam", title: "Howpsuzlyk we KVKK", text: "Maglumatlaryň nähili goralýandygy we entek etmedik işlerimiz.", url: "/guvenlik", link_label: "Howpsuzlyk sahypasy" },
					{ eyebrow: "Işler", title: "Salgylanmalar", text: "Işläp düzen ýörite programma taslamalarymyz.", url: "/portfolio", link_label: "Salgylanmalar" },
				],
			},
			{ type: "cta", title: "Soragyňyz barmy?", text: "Önüm, irki elýeterlilik ýa-da ýörite taslama barada ýazyň; esaslandyryjylar jogap berer.", button: "Biz bilen habarlaşyň", url: "/contact-us" },
		],
	},

	service_ai: {
		blocks: [
			{
				type: "hero",
				badge: "ERP özeni + modullar + taýýar önümler",
				title: "Bir özen, zerurlyga görä giňeýän önümler",
				subtitle: "AgotaSoft ERP özendir; modullar onuň üstünde gurulýar. Mundan başga-da, häzir ulanyp boljak taýýar önümlerimiz we ýörite programma hyzmatymyz bar.",
				cta_primary: "Zerurlygyňyzy ýazyň",
				cta_primary_url: "/contact-us",
				cta_secondary: "Doly katalog",
				cta_secondary_url: "/solutions",
			},
			{
				type: "links",
				eyebrow: "Dört ugur",
				title: "Näme hödürleýäris",
				items: [
					{ eyebrow: "Özen", tag: "Pilot", title: "AgotaSoft ERP", text: "Satuw, ätiýaçlyk, satyn alyş, bank we buhgalteriýa bir ulgamda; gaýtalanýan işleri agentler taýýarlaýar.", url: "/erp", link_label: "ERP bilen tanyşyň" },
					{ eyebrow: "Modullar", tag: "Ýakynda", title: "ERP modullary", text: "Bank, töleg ýygnamak, teklipler, ammar, aýlyk hasaplamasy we beýlekiler: şol bir maglumat bilen işleýän goşmaça modullar.", url: "/solutions", link_label: "Katalogda görüň" },
					{ eyebrow: "Taýýar önümler", tag: "Elýeterli", done: true, title: "Häzir ulanyp bolýanlar", text: "Ön Muhasebe, Kârlılık.NET, QR Menü we beýlekiler; bahasy açyk, demo ýa-da synag döwri bilen.", url: "/pricing", link_label: "Bahalara serediň" },
					{ eyebrow: "Hyzmat", tag: "Elýeterli", done: true, title: "Ýörite programma we korporatiw web sahypa", text: "Kompaniýaňyz üçin ýörite programma ýa-da dolandyryş panelli korporatiw saýt.", url: "/kurumsal-website", link_label: "Korporatiw web sahypa" },
				],
			},
			{
				type: "links",
				eyebrow: "Elýeterli",
				title: "Häzir ulanyp boljak önümler",
				soft: true,
				items: [
					{ tag: "Elýeterli", done: true, title: "AgotaSoft Ön Muhasebe", text: "Köp walýuta, ştrih-kod bilen satuw; iOS programmasy we web paneli.", url: "/pre-accounting", link_label: "Önüm bilen tanyşyň" },
					{ tag: "Elýeterli", done: true, title: "Kârlılık.NET", text: "Marketpleýs satyjylary üçin komissiýa, eltip bermek we mahabat çykdajylary aýrylan arassa girdeji.", url: "/karlilik", link_label: "Önüm bilen tanyşyň" },
					{ tag: "Elýeterli", done: true, title: "AgotaSoft QR Menü", text: "QR menýu, stoldan sargyt, aşhana ekrany we stol hasaby.", url: "/adisyon-qr", link_label: "Önüm bilen tanyşyň" },
					{ tag: "Elýeterli", done: true, title: "Cepte Ne Var", text: "WhatsApp arkaly çykdajy we býudjet kömekçisi.", url: "https://ceptenevar.com", link_label: "ceptenevar.com" },
					{ tag: "Beta", title: "Görevim Ne", text: "Habarlaşyk programmasyndan tabşyryk dolandyryşy.", url: "https://gorevimne.com", link_label: "gorevimne.com" },
					{ tag: "Elýeterli", done: true, title: "Planlayalim", text: "Senenama, onlaýn ýazylyş we müşderi depderi bir programmada.", url: "https://planlayalim.com", link_label: "planlayalim.com" },
				],
			},
			{
				type: "links",
				eyebrow: "Ýakynda",
				title: "Taýýarlanýanlar",
				items: [
					{ tag: "Ýakynda", title: "AgotaSoft CRM", text: "Müşderiler, mümkinçilikler we satuw akymy; ERP-däki kontragent kartasy bilen şol bir maglumatda.", url: "/crm", link_label: "Meýilnama serediň" },
					{ tag: "Ýakynda", title: "AgotaSoft LMS", text: "Korporatiw okuw, synaglar we ösüşi yzarlamak.", url: "/lms", link_label: "Meýilnama serediň" },
					{ tag: "Ýakynda", title: "Mobil ştrih-kod ulgamy", text: "Telefon bilen inwentarizasiýa; tapawut ERP-de tassyklama düşýär.", url: "/mobil-barkod", link_label: "Meýilnama serediň" },
				],
			},
			{
				type: "steps",
				eyebrow: "Başlangyç",
				title: "Nähili başlaýarys",
				items: [
					{ title: "Ýazyň", text: "Zerurlygyňyzy we ulanýan programmaňyzy aragatnaşyk formy arkaly iberiň." },
					{ title: "Gürrüňdeş bolalyň", text: "Esaslandyryjylar bilen gysga gürrüňde haýsy önümiň size laýykdygyny bilelikde kesgitläris." },
					{ title: "Başlalyň", text: "Elýeterli önümleriň köpüsinde demo ýa-da synag döwri bar; ERP üçin sizi pilot nobatyna goşarys." },
				],
			},
			{ type: "cta", title: "Haýsysynyň size laýykdygyny bilmeýärsiňizmi?", text: "Gysgaça ýazyň, dogry önümi bilelikde saýlalyň. Häzir töleg almaýarys.", button: "Biz bilen habarlaşyň", url: "/contact-us" },
		],
	},

	crm_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Ýakynda · senesi entek belli däl",
				title: "Müşderi bilen baglanyşykly ähli zat ERP-däki kontragent kartasynyň ýanynda",
				subtitle: "AgotaSoft CRM müşderileri, mümkinçilikleri we satuw akymyny ERP bilen şol bir maglumatda saklamak üçin taslanýar. Entek elýeterli däl; ilkinji ulanyjylar üçin garaşylýanlaryň sanawy açyk.",
				cta_primary: "Garaşylýanlaryň sanawyna ýazylyň",
				cta_primary_url: contact("crm"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Meýilleşdirilýän çäk",
				title: "Ilkinji wersiýa üçin pikirlerimiz",
				numbered: true,
				items: [
					{ status: "Meýilleşdirilýär", title: "Müşderi we kontakt kartalary", text: "ERP-däki kontragent kartasy bilen umumy ýazgy; şol bir müşderi iki gezek açylmaýar." },
					{ status: "Meýilleşdirilýär", title: "Mümkinçilikler we satuw akymy", text: "Teklipleri tapgyrlar boýunça yzarlamak, garaşylýan mukdar we sene." },
					{ status: "Meýilleşdirilýär", title: "Teklipden sargyda", text: "Tassyklanan teklip ERP-de sargyda öwrülýär; maglumat göçürilmeýär." },
					{ status: "Meýilleşdirilýär", title: "Hereketler we tabşyryklar", text: "Jaňlar, duşuşyklar we ýatlatmalar müşderi kartasynda." },
					{ status: "Meýilleşdirilýär", title: "Galyndy görünýär", text: "Satuw wekili müşderiniň açyk galyndysyny we töleg möhletini görýär." },
					{ status: "Meýilleşdirilýär", title: "Satuw hasabatlary", text: "Akymyň gymmaty, ýeňiş derejesi we satuw wekilleri boýunça jemleme." },
				],
				note: "Çäk pilot ulanyjylar bilen bilelikde takyklanar. Bu ýerde ýazylanlar wada däl, meýilnama.",
			},
			{
				type: "split",
				eyebrow: "Näme üçin ERP bilen bilelikde",
				title: "Aýry CRM-de ýitýän üç zat",
				text: "Aýry CRM-de şol bir müşderi iki gezek açylýar, galyndy görünmeýär, teklip sargyda öwrülende maglumat göçürilýär. AgotaSoft CRM ERP-däki kontragent, teklip we töleg ýygnamak maglumatlaryny göni ulanar ýaly taslanýar.",
				bullets: ["Bir müşderi ýazgysy", "Satuw wekili açyk galyndyny görýär", "Tassyklanan teklip ERP-de sargyda öwrülýär"],
				aside_title: "Ýagdaýy",
				aside: soonAside([{ label: "Baglanyşykly önüm", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Köp berilýän soraglar",
				items: [
					{ q: "Haçan elýeterli bolar?", a: "Sene bermeýäris. Ilki AgotaSoft ERP V1 (Mart 2027) çykar. Garaşylýanlaryň sanawyndakylara ilki biz habar bereris." },
					{ q: "CRM-i ERP-siz ulanyp bilermikäm?", a: "Entek karar bermedik. Taslama ERP bilen umumy maglumata esaslanýar; aýry ulanmagy pilot pikirlerine görä seljereris." },
					{ q: "Häzirki müşderi sanawymy geçirip bilermikäm?", a: "Excel ýa-da CSV arkaly müşderileri we kontaktlary import etmek meýilleşdirilýär. Jikme-jiklikler çykjak wagtyna ýakyn takyklanar." },
				],
			},
			{ type: "cta", title: "Ilkinji ulanyjylaryň biri boluň", text: "Garaşylýanlaryň sanawyna ýazylyň; meýilnama takyklandygyça size habar bereris.", button: "Garaşylýanlaryň sanawyna ýazylyň", url: contact("crm") },
		],
	},

	lms_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Ýakynda · senesi entek belli däl",
				title: "Korporatiw okuwy bir ýerden meýilleşdiriň we ölçäň",
				subtitle: "AgotaSoft LMS sapaklary, synaglary we ösüşi yzarlamagy bir ýerde jemlemek üçin taslanýar. Entek elýeterli däl; garaşylýanlaryň sanawy açyk.",
				cta_primary: "Garaşylýanlaryň sanawyna ýazylyň",
				cta_primary_url: contact("lms"),
				cta_secondary: "Beýleki önümler",
				cta_secondary_url: "/service",
			},
			{
				type: "features",
				eyebrow: "Meýilleşdirilýän çäk",
				title: "Ilkinji wersiýa üçin pikirlerimiz",
				numbered: true,
				items: [
					{ status: "Meýilleşdirilýär", title: "Sapaklar we mazmun", text: "Wideo, resminamalar we sapak tertibi; mazmunyň yzygiderliligini özüňiz kesgitleýärsiňiz." },
					{ status: "Meýilleşdirilýär", title: "Onlaýn synag", text: "Soraglar binýady, wagt çägi we awtomatik bahalandyrma." },
					{ status: "Meýilleşdirilýär", title: "Okuw meýilnamasy", text: "Rola ýa-da bölüme görä hökmany okuwlary bellemek." },
					{ status: "Meýilleşdirilýär", title: "Öňegidiş hasabatlary", text: "Kim haýsy okuwy tamamlady, kimde näme galdy." },
					{ status: "Meýilleşdirilýär", title: "Sertifikat", text: "Okuwy tamamlana awtomatik resminama." },
					{ status: "Meýilleşdirilýär", title: "Telefondan elýeterlilik", text: "Aýry programma gerek däl, telefonda brauzer arkaly işleýär." },
				],
				note: "Çäk pilot ulanyjylar bilen bilelikde takyklanar. Bu ýerde ýazylanlar wada däl, meýilnama.",
			},
			{
				type: "split",
				eyebrow: "Kimler üçin",
				title: "Okuwy Excel-de we e-poçtada yzarlaýan toparlar üçin",
				text: "Hökmany okuwlary, täze işgärleri uýgunlaşdyrmagy we içki synaglary dargynyk faýllar bilen alyp barýan kärhanalar üçin bir ýer taýýarlaýarys.",
				bullets: ["Adam resurslary we okuw jogapkärleri", "Şahamçalarda ýa-da meýdanda işleýän toparlar", "Täze işgärleri uýgunlaşdyrmak"],
				aside_title: "Ýagdaýy",
				aside: soonAside(),
				soft: true,
			},
			{
				type: "faq",
				title: "Köp berilýän soraglar",
				items: [
					{ q: "Haçan elýeterli bolar?", a: "Sene bermeýäris. Garaşylýanlaryň sanawyndakylara ilki biz habar bereris." },
					{ q: "AgotaSoft ERP bilen baglanyşygy bolarmy?", a: "Işgärleriň sanawyny ERP-den almagy göz öňünde tutýarys; LMS-iň aýratyn hem ulanylyp bilinmegini isleýäris." },
					{ q: "Häzirki okuw mazmunymy ýükläp bilermikäm?", a: "Wideo we resminama ýüklemek meýilleşdirilýär. SCORM goldawy barada entek karar berilmedi." },
				],
			},
			{ type: "cta", title: "Ilkinji ulanyjylaryň biri boluň", text: "Garaşylýanlaryň sanawyna ýazylyň; meýilnama takyklandygyça size habar bereris.", button: "Garaşylýanlaryň sanawyna ýazylyň", url: contact("lms") },
		],
	},

	barkod_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Ýakynda · ERP moduly",
				title: "Telefon bilen inwentarizasiýa, ERP-däki ätiýaçlyk bilen şol bir maglumatda",
				subtitle: "Mobil ştrih-kod ulgamy ammarda we dükanda inwentarizasiýany, girdeji-çykdajy hereketlerini we geçirimi telefonyň kamerasy bilen etmek üçin taslanýar. AgotaSoft ERP-niň ätiýaçlyk maglumatlary bilen işlär.",
				cta_primary: "Garaşylýanlaryň sanawyna ýazylyň",
				cta_primary_url: contact("mobil-barkod"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Meýilleşdirilýän çäk",
				title: "Ilkinji wersiýa üçin pikirlerimiz",
				numbered: true,
				items: [
					{ status: "Meýilleşdirilýär", title: "Kamera bilen okamak", text: "Aýry okaýjy enjamsyz, telefonyň kamerasy bilen ştrih-kod we QR okamak." },
					{ status: "Meýilleşdirilýär", title: "Inwentarizasiýa", text: "Inwentarizasiýa resminamasy, tekjeler boýunça sanamak we tapawutlaryň sanawy." },
					{ status: "Meýilleşdirilýär", title: "Kabul etmek, iberiş, geçirim", text: "Haryt kabul etmek, iberiş we ammarlaryň arasynda geçirim." },
					{ status: "Meýilleşdirilýär", title: "Haryt barada maglumat", text: "Okalan harydyň galyndysy, bahasy we tekjedäki ýeri." },
				],
				note: "Çäk pilot ulanyjylar bilen bilelikde takyklanar. Bu ýerde ýazylanlar wada däl, meýilnama.",
			},
			{
				type: "split",
				eyebrow: "Tassyklama ýörelgesi",
				title: "Inwentarizasiýa tapawudy ätiýaçlygy öz-özünden üýtgetmeýär",
				text: "Inwentarizasiýanyň netijesi düzediş teklibi hökmünde ERP-de tassyklama nobatyna düşýär. Ygtyýarly adam tapawudy görüp tassyklandan soň ätiýaçlyk ýazgysy döreýär; her amal kimiň tassyklandygy bilen ýazylýar.",
				bullets: ["Tapawutlaryň sanawy ilki barlanýar", "Tassyklanandan soň düzediş resminamasy döreýär", "Gerek bolsa ters ýazgy bilen yzyna alynýar"],
				aside_title: "Ýagdaýy",
				aside: soonAside([{ label: "Baglanyşykly önüm", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Köp berilýän soraglar",
				items: [
					{ q: "Aýry ştrih-kod okaýjy gerek bolarmy?", a: "Meýilnama telefonyň kamerasy bilen okamak. Bluetooth okaýjy goldawyny soňra seljereris." },
					{ q: "Haçan elýeterli bolar?", a: "Sene bermeýäris; AgotaSoft ERP V1-den soň geler." },
				],
			},
			{ type: "cta", title: "Inwentarizasiýany henizem kagyz bilen geçirýärsiňizmi?", text: "Garaşylýanlaryň sanawyna ýazylyň; ilkinji synaglar üçin siz bilen habarlaşarys.", button: "Garaşylýanlaryň sanawyna ýazylyň", url: contact("mobil-barkod") },
		],
	},

	web_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Elýeterli · hyzmat",
				title: "Dolandyryş panelli, çalt we gözleg ulgamlarynda tapylýan korporatiw saýt",
				subtitle: "Kompaniýaňyz üçin ýörite taslanan, mazmunyny özüňiz täzeläp bilýän web sahypasyny gurýarys. Bu saýt hem şol gurluş bilen işleýär.",
				cta_primary: "Teklip soraň",
				cta_primary_url: contact("kurumsal-website"),
				cta_secondary: "Mysal taslama",
				cta_secondary_url: "/portfolio/simad-brode",
			},
			{
				type: "features",
				eyebrow: "Näme girýär",
				title: "Korporatiw saýtda bolmaly zatlar",
				items: [
					{ icon: "fas fa-pen-ruler", title: "Size ýörite dizaýn", text: "Taýýar şablon däl; brendiňize we mazmunyňyza görä taslanýar." },
					{ icon: "fas fa-sliders", title: "Dolandyryş paneli", text: "Sahypalary, önümleri, topary we soraglary kod bilmezden täzeleýärsiňiz." },
					{ icon: "fas fa-language", title: "Köp dilli gurluş", text: "Her dil öz salgysynda; agotasoft.com bäş dilde elýeterli." },
					{ icon: "fas fa-magnifying-glass", title: "Gözleg ulgamlary üçin esaslar", text: "Saýt kartasy, dil belgileri, gurluşly maglumatlar we çalt açylýan sahypalar." },
					{ icon: "fas fa-envelope-open-text", title: "Aragatnaşyk formy", text: "E-poçta habarnamasy we hyýanatçylykly ulanyşa garşy çäk bilen." },
					{ icon: "fas fa-server", title: "Işe girizmekde goldaw", text: "Domen, hosting we Cloudflare sazlamalarynda kömek." },
				],
			},
			{
				type: "steps",
				eyebrow: "Iş tertibi",
				title: "Üç ädimde işe girizmek",
				soft: true,
				items: [
					{ title: "Öwrenmek", text: "Maksadyňyzy, sahypalary we mazmuny bilelikde kesgitleýäris." },
					{ title: "Dizaýn", text: "Baş sahypanyň we içki sahypalaryň dizaýnyny tassyklamaňyza hödürleýäris." },
					{ title: "Işläp düzmek we işe girizmek", text: "Saýty gurýarys, mazmuny ýerleşdirýäris we işe girizýäris; paneli nähili ulanmalydygyny görkezýäris." },
				],
			},
			{
				type: "split",
				eyebrow: "Mysal",
				title: "agotasoft.com nähili gurlan",
				text: "Sahypalar öňünden döredilip, statik görnüşde ýerleşdirilýär; mazmun PHP we MySQL bilen işleýän dolandyryş panelinden gelýär.",
				bullets: ["Statik sahypalar: çalt açylýar, hüjüm üçin gowşak ýerleri az", "Mazmun panelden, çap etmek bir basyşda", "Bäş dil, her dil öz salgysynda"],
				link: "/portfolio/simad-brode",
				link_label: "Şimad Brode taslamasyna serediň",
			},
			{
				type: "faq",
				title: "Köp berilýän soraglar",
				items: [
					{ q: "Bahasy näçe?", a: "Işiň göwrümine bagly. Zerurlygyňyzy ýazyň, teklip taýýarlarys. Häzir onlaýn töleg almaýarys." },
					{ q: "Näçe wagt alýar?", a: "Sahypalaryň sanyna we mazmunyň taýýardygyna bagly. Teklip bilen bilelikde iş tertibiniň möhletlerini bereris." },
					{ q: "Saýty soňra özüm täzeläp bilermikäm?", a: "Hawa. Tekst, suratlar, topar, soraglar ýaly mazmuny dolandyryş panelinden üýtgedip bilersiňiz." },
				],
			},
			{ type: "cta", title: "Saýtyňyzy täzelemek isleýärsiňizmi?", text: "Häzirki saýtyňyzy we maksadyňyzy ýazyň, teklip taýýarlarys.", button: "Teklip soraň", url: contact("kurumsal-website") },
		],
	},
};

// Replaces the CMS FAQ collection (published from the DB in TR; static JSON in the other languages).
export const faq = [
	{ column: "1", question: "AgotaSoft ERP-ni häzir ulanyp bilerinmi?", answer: "Entek ýok. AgotaSoft ERP pilot tapgyrynda; V1 2027-nji ýylyň martynda çykar. Irki elýeterlilik üçin aragatnaşyk formy arkaly ýazyň." },
	{ column: "1", question: "\"AI esasly ERP\" näme diýmek?", answer: "Bank gabat getirmesi, gelen e-resminamalar, töleg ýygnamak boýunça ýatlatmalar we aý ahyry ýaly gaýtalanýan işleri agentler taýýarlaýar; siz tassyklaýarsyňyz. Tassyklamasyz bir setir hem ýazylmaýar." },
	{ column: "1", question: "Maglumatlarym nähili goralýar?", answer: "Her kompaniýanyň maglumatlary aýry saklanýar, elýeterlilik rol hukuklary bilen çäklendirilýär. Jikme-jiklikler we entek etmedik işlerimiz Howpsuzlyk we KVKK sahypasynda." },
	{ column: "1", question: "Haýsy önümleriňiz häzir elýeterli?", answer: "Ön Muhasebe, Kârlılık.NET, QR Menü, Cepte Ne Var, Görevim Ne (beta) we Planlayalim. CRM, LMS we Mobil ştrih-kod ulgamy ýakynda." },
	{ column: "1", question: "Häzirki programmamdan geçip bilerinmi?", answer: "AgotaSoft ERP-de açylyş galyndylaryny we ýapylmadyk ýazgylary geçirmek V1-iň maksatlarynyň hatarynda. Ulanýan programmaňyzy formda görkeziň." },
	{ column: "2", question: "Töleg alýarsyňyzmy?", answer: "Ýok, häzir töleg almaýarys. Bahasy açyk önümlerde bahany görüp bilersiňiz; satyn almagyň ýerine biz bilen habarlaşyň." },
	{ column: "2", question: "Mugt demo ýa-da synag döwri barmy?", answer: "Elýeterli önümlerimiziň köpüsinde mugt demo ýa-da synag döwri bar; möhleti önüme görä üýtgeýär. AgotaSoft ERP pilot tapgyrynda: irki elýeterlilik üçin biz bilen habarlaşyň." },
	{ column: "2", question: "e-Fatura we GİB bilen integrasiýa barmy?", answer: "Ön Muhasebe-de her hasap-faktura resminama görnüşi (e-Fatura, e-Arşiw ýa-da kagyz) bellenýär; GİB-e (Türkiýäniň Girdejiler dolandyryşy) göni iberýän integrator baglanyşygy ýok. AgotaSoft ERP V1-de resminamalar GİB portalyna el bilen ýüklenýär we yzarlanýar; integrator baglanyşygy indiki wersiýada." },
	{ column: "2", question: "Telefondan ulanyp bilerinmi?", answer: "Ön Muhasebe-niň iOS programmasy we web paneli bar. AgotaSoft ERP-de tassyklamalar üçin mobil ekran V1 dizaýnynda göz öňünde tutulýar." },
	{ column: "2", question: "Goldaw nähili işleýär?", answer: "info@agotasoft.com we telefon arkaly habarlaşyp bilersiňiz; soraglaryňyza esaslandyryjylar jogap berýär. Belli bir jogap möhletini kepillendirmeýäris." },
];

export const meta = {
	about: { title: "Biz barada | AgotaSoft", description: "AgotaSoft Türkiýäniň kiçi we orta kärhanalary üçin AI esasly ERP işläp düzýän iki adamlyk topar. Näme edýändigimiz, nähili işleýändigimiz we häzir elýeterli önümlerimiz." },
	service: { title: "Çözgütlerimiz | AgotaSoft ERP, modullar we taýýar önümler", description: "AgotaSoft ERP özeni, ýakynda geljek modullar, häzir ulanyp bolýan taýýar önümler we ýörite programma hyzmaty." },
	crm: { title: "AgotaSoft CRM | Ýakynda: ERP bilen şol bir maglumatda müşderiler we satuw", description: "Müşderileri, mümkinçilikleri we satuw akymyny ERP-däki kontragent kartasy bilen şol bir maglumatda saklamak üçin taslanýan AgotaSoft CRM. Ýakynda; garaşylýanlaryň sanawy açyk." },
	lms: { title: "AgotaSoft LMS | Ýakynda: korporatiw okuw we synaglar", description: "Sapaklary, synaglary, okuw meýilnamasyny we öňegidiş hasabatlaryny bir ýerde jemlejek AgotaSoft LMS. Ýakynda; garaşylýanlaryň sanawy açyk." },
	barkod: { title: "Mobil ştrih-kod ulgamy | Ýakynda: telefon bilen inwentarizasiýa", description: "Telefonyň kamerasy bilen inwentarizasiýa, kabul etmek, iberiş we geçirim. Inwentarizasiýa tapawudy ERP-de tassyklama düşýär. Ýakynda; garaşylýanlaryň sanawy açyk." },
	web: { title: "Korporatiw web sahypa | Dolandyryş panelli, köp dilli korporatiw saýt", description: "Size ýörite dizaýn, dolandyryş paneli, köp dilli gurluş we gözleg ulgamlary üçin esaslar bilen korporatiw web sahypa. Teklip üçin ýazyň." },
};
