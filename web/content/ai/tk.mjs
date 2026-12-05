// TK (Turkmen, Latin) content for the AI-native pages.
const contact = "/contact-us?urun=erp#demo";

const agents = {
	eyebrow: "Agentler",
	title: "Birinji tapgyryň agentleri",
	subtitle: "Her agent bir işi öz üstüne alýar: maglumaty ýygnaýar, teklibi taýýarlaýar we sebäbini ýazýar. Karary siz berýärsiňiz.",
	badge: "Işlenip düzülýär",
	trigger_label: "Haçan işleýär",
	prepares_label: "Näme taýýarlaýar",
	approval_label: "Tassyklama",
	items: [
		{ key: "banka", icon: "fas fa-building-columns", title: "Bank agenti", text: "Bank hereketlerini hasap-fakturalar we kontragentler bilen gabat getirýär.", trigger: "Bank göçürmesi import edilende", prepares: "Gabat getirme teklibi, çykdajy we komissiýa ýazgysynyň taslamasy", approval: "Siz tassyklanyňyzdan soň ýazylýar; düzgüne laýyk hereketler toplumlaýyn tassyklama gelýär" },
		{ key: "ebelge", icon: "fas fa-file-invoice", title: "Gelen e-resminama agenti", text: "Gelen e-Fatura (elektron hasap-faktura) we çekleri okaýar, ýazgyny taýýarlaýar.", trigger: "Gelen gutusyna e-Fatura, e-arhiw hasap-faktura ýa-da çek düşende", prepares: "Hasap kodly žurnal ýazgysynyň teklibi, haryt kartasy bilen gabat getirme, gaýtalanma duýduryşy", approval: "Teklip edilen ýazgyny görüp, \"Tassykla we ýaz\" diýýärsiňiz" },
		{ key: "kapanis", icon: "fas fa-calendar-check", title: "Ýapyş we maslahatçy agenti", text: "Aý ahyryny maliýe maslahatçyňyz (SMMM) üçin taýýar edýär.", trigger: "Döwrüň ahyry ýakynlaşanda ýa-da maslahatçy bellik galdyranda", prepares: "Ýapyş barlag sanawy, KDV (GBS) hasaplaşygynyň deslapky görnüşi, ýetmeýän resminamalaryň sanawy", approval: "Döwri diňe ygtyýarly adam ýapýar" },
		{ key: "tahsilat", icon: "fas fa-hand-holding-dollar", title: "Töleg ýygnamak agenti", text: "Möhleti gelen algylary ýatladýar, töleg wadasyny yzarlaýar.", trigger: "Töleg möhleti gelende we müşderi jogap berende", prepares: "Basgançakly ýatlatma haty, töleg wadasynyň ýazgysy, satuw wekili üçin baryp görmek tabşyrygy", approval: "Her hat siziň tassyklamaňyz bilen iberilýär" },
	],
	next: { badge: "Indiki tapgyr", title: "Şertli sargyt agenti", text: "Ätiýaçlyk çäkden aşak düşende we baha şertiňiz ýerine ýetende sargyt taslamasyny taýýarlaýar." },
	principle_title: "Ýörelge",
	principle: "Agentler tassyklamasyz hasap kitabyna ýazmaýar. Her teklip öz sebäbi we hasap kitabyna täsiri bilen gelýär. Her amal kimiň tassyklandygy bilen audit žurnalyna düşýär; gerek bolsa ters ýazgy bilen yzyna alynýar.",
};

const tour = {
	eyebrow: "Önüm bilen tanyşlyk",
	title: "V1 dizaýnyndan ekranlar",
	subtitle: "Ofisde klawiatura bilen, meýdanda telefon bilen. Aşakdaky suratlar V1 dizaýnyndan alyndy we mysal maglumatlary öz içine alýar.",
	caption: "Dizaýnyň deslapky görnüşi · mysal maglumat",
	tabs: [
		{ key: "gelen", label: "Gelen gutusy", image: "/images/ai/gelen-kutusu.png", alt: "Gelen gutusy ekrany: gelen e-Fatura üçin teklip edilen žurnal ýazgysy we onuň sebäbi", text: "Gelen resminama üçin teklip edilen ýazgy, onuň sebäbi we meňzeş öňki ýazgylar bir ekranda." },
		{ key: "banka", label: "Bank", image: "/images/ai/banka.png", alt: "Bank ekrany: bank hereketleri we gabat getirme teklipleri", text: "Hereketler çepde, gabat getirme teklipleri sagda. Düzgüne laýyklar toplumlaýyn tassyklama gelýär." },
		{ key: "sor", label: "Sora", image: "/images/ai/sor.png", alt: "Sora ekrany: adaty dilde berlen sorag we tablisa görnüşli jogap", text: "Maglumatlaryňyza adaty dilde sorag beriň; jogap hasaplamanyň çeşmesi bilen gelýär." },
		{ key: "aysonu", label: "Aý ahyry", image: "/images/ai/ay-sonu.png", alt: "Aý ahyrynyň ýapyş ekrany: barlag sanawy we ýagdaýlar", text: "Ýapyş sanawy näme tamamlanandygyny we nämäniň garaşýandygyny görkezýär." },
		{ key: "mobil", label: "Mobil tassyklama", image: "/images/ai/onaylar-mobil.png", alt: "Telefonda tassyklama nobaty", text: "Eýesi tassyklamalary telefondan berýär; her kartda hasap kitabyna täsiri ýazylýar.", mobile: true },
	],
};

const modules = {
	eyebrow: "Modullar",
	title: "Bir ERP, zerurlyga görä açylýan modullar",
	subtitle: "Goşmaça önümlerimiz aýry programmalar däl, şol bir ERP-niň ygtyýarnamaly modullary. Bir maglumat, bir hukuk ulgamy, şol bir agent binýady.",
	core_title: "ERP özeni",
	core_badge: "V1-de",
	core: [
		"Satuw hasap-fakturasy we klawiatura bilen hasap-faktura ýazmak",
		"Kontragentler, töleg ýygnamak we tölegler",
		"Harytlar, ätiýaçlyk, ammar we inwentarizasiýa",
		"Satyn alyş hasap-fakturalary we haryt kabul etmek",
		"Bank we kassa gabat getirmesi",
		"Žurnal, aýlanma-saldo wedomosty we GBS hasaplaşygy",
		"Hasabatlar we Sora",
		"Maslahatçy üçin eksport",
		"Ştrih-kodly meýdan ekranlary",
	],
	roadmap_badge: "Ýol kartasy",
	groups: [
		{ name: "Satuw we meýdan", items: [{ name: "Meýdan satuwy", slug: "agota-plasiyer" }, { name: "Teklipler", slug: "agota-teklif" }, { name: "Sargytlar", slug: "agota-siparis" }, { name: "Diler portaly", slug: "agota-bayi" }] },
		{ name: "Ätiýaçlyk we logistika", items: [{ name: "Ammar", slug: "agota-depo" }, { name: "Iberiş", slug: "agota-sevk" }, { name: "StokSenk", slug: "agota-stoksenk" }] },
		{ name: "Satyn alyş", items: [{ name: "Satyn alyş", slug: "agota-satinal" }, { name: "Islegler", slug: "agota-talep" }, { name: "Üpjün edijiler", slug: "agota-tedarikci" }, { name: "Özüne düşýän gymmat", slug: "agota-maliyet" }] },
		{ name: "Maliýe", items: [{ name: "Bank", slug: "agota-banka" }, { name: "Töleg ýygnamak", slug: "agota-tahsilat" }, { name: "Çekler we weksiller", slug: "agota-cek" }] },
		{ name: "Öndüriş", items: [{ name: "Öndüriş", slug: "agota-uretim" }, { name: "Ussahana", slug: "agota-atolye" }] },
		{ name: "Maslahatçy we tassyklama", items: [{ name: "Maslahatçy", slug: "agota-musavir" }, { name: "Tassyklama", slug: "agota-onay" }, { name: "Aýlyk hasaplamasy", slug: "agota-bordro" }] },
	],
	note: "Ýol kartasyndaky modullar işlenip düzülýär; senesini bermeýäris. Ileri tutulýan ugurlar pilot kärhanalaryň zerurlygyna görä kesgitlenýär.",
};

const cta = {
	title: "Pilot kärhanalaryň biri boluň.",
	text: "V1-i az sanly kärhana bilen bilelikde işe girizýäris. Töleg alynmaýar; formy dolduryň, size jaň ederis.",
	button: "Biz bilen habarlaşyň",
	url: contact,
};

const homeAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 Mart 2027",
		title: "Siziň tassyklamaňyz bolmasa bir setir hem ýazmaýan ERP.",
		subtitle: "AgotaSoft ERP-de agentler bank, e-resminama, töleg ýygnamak we aý ahyry işlerini taýýarlaýar. Siz tassyklaýarsyňyz; hasap kitabyna täsirini ýazmazdan öň görýärsiňiz.",
		cta_primary: "Irki elýeterlilik üçin habarlaşyň",
		cta_primary_url: contact,
		cta_secondary: "Agentleri görüň",
		cta_secondary_url: "#ajanlar",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP umumy syn ekrany: kassa, algylar, bergiler we garaşýan işler",
		caption: "Dizaýnyň deslapky görnüşi · mysal maglumat",
		queue: {
			title: "Tassyklama nobaty",
			count: "3 teklip",
			approve: "Tassykla",
			items: [
				{ agent: "Bank", text: "14 töleg 14 hasap-faktura bilen gabat geldi" },
				{ agent: "e-Resminama", text: "Kuzey Ambalaj · satyn alyş hasap-fakturasynyň ýazgysy" },
				{ agent: "Töleg ýygnamak", text: "Deniz Yapı üçin 2-nji ýatlatma" },
			],
		},
		ledger: {
			title: "Hasap kitabyna täsiri",
			subtitle: "Teklip edilen ýazgy · tassyklanandan soň ýazylýar",
			account: "Hasap",
			debit: "Debet",
			credit: "Kredit",
			lines: [
				{ code: "153.01", name: "Täjirçilik harytlary", debit: "72.000,00", credit: "" },
				{ code: "191.01", name: "Hasaba alynýan GBS", debit: "14.400,00", credit: "" },
				{ code: "320", name: "Üpjün edijiler · Kuzey Ambalaj", debit: "", credit: "86.400,00" },
			],
			total: "Ýazgy deňagramly",
		},
		ask: {
			title: "Sora",
			question: "Bu aý iň gijä galyp kim töledi?",
			answer: "Deniz Yapı: ortaça 23 gün gijikme, açyk galyndy ₺48.200. Çeşme: kontragentiň hasap göçürmesi, 1–30 noýabr.",
		},
	},
	how: {
		eyebrow: "Nähili işleýär",
		title: "Agent taýýarlaýar, karary siz berýärsiňiz",
		steps: [
			{ title: "Agent taýýarlaýar", text: "Bank hereketi, gelen hasap-faktura ýa-da töleg möhleti gelende degişli agent işi öz üstüne alýar we teklibi taýýarlaýar." },
			{ title: "Siz tassyklaýarsyňyz", text: "Teklip sebäbi bilen tassyklama nobatyna düşýär. Ony üýtgedýärsiňiz, tassyklaýarsyňyz ýa-da ret edýärsiňiz." },
			{ title: "Täsiri görünýär", text: "Ýazmazdan öň hasap kitabyna täsirini görýärsiňiz. Her tassyklama audit žurnalyna ýazylýar; gerek bolsa ters ýazgy bilen yzyna alynýar." },
		],
	},
	agents,
	tour,
	modules,
	trust: {
		cards: [
			{ eyebrow: "Maliýe maslahatçylary üçin", title: "Müşderiňiziň aýy size taýýar gelsin", text: "Ýapyş sanawy, deslapky barlag we eksport. Maslahatçynyň bellikleri müşderiniň ekranynda görünýär.", link_label: "Maslahatçy sahypasy", link: "/musavir" },
			{ eyebrow: "Howpsuzlyk we KVKK", title: "Näme edendigimizi we nämäni entek etmändigimizi ýazýarys", text: "Tassyklama ýörelgesi, audit žurnaly, rol hukuklary we kompaniýalaryň arasynda maglumat izolýasiýasy.", link_label: "Howpsuzlyk sahypasy", link: "/guvenlik" },
		],
	},
	ready: {
		eyebrow: "Häzir ulanyp bolýar",
		title: "Işleýän önümlerimiz",
		subtitle: "ERP pilody dowam edýän wagtynda bu önümleri derrew ulanyp bilersiňiz.",
		beta: "Beta",
		items: [
			{ name: "AgotaSoft Ön Muhasebe", tagline: "Hasap-faktura, kontragentler we ştrih-kod bilen satuw", href: "/pre-accounting" },
			{ name: "Kârlılık.NET", tagline: "Marketpleýs satyjylary üçin hakyky arassa girdeji", href: "/karlilik" },
			{ name: "QR Menü", tagline: "Stoldan sargyt we stol hasaby", href: "/adisyon-qr" },
			{ name: "Cepte Ne Var", tagline: "WhatsApp arkaly çykdajy we býudjet kömekçisi", href: "https://ceptenevar.com", external: true },
			{ name: "Görevim Ne", tagline: "Habarlaşyk programmasyndan tabşyryk dolandyryşy", href: "https://gorevimne.com", external: true, beta: true },
		],
	},
	cta,
};

const erpAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 Mart 2027",
		title: "AI esasly ERP: agentler taýýarlaýar, siz tassyklaýarsyňyz.",
		subtitle: "Satuw, ätiýaçlyk, satyn alyş, bank we buhgalteriýa bir ulgamda. Gaýtalanýan işleri agentler taýýarlaýar; siziň tassyklamaňyz bolmasa hasap kitabyna hiç zat ýazylmaýar.",
		cta_primary: "Irki elýeterlilik üçin habarlaşyň",
		cta_primary_url: contact,
		cta_secondary: "V1-iň çägi",
		cta_secondary_url: "#kapsam",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP umumy syn ekrany",
		caption: "Dizaýnyň deslapky görnüşi · mysal maglumat",
	},
	scope: {
		eyebrow: "V1-iň çägi",
		title: "V1-de näme bar",
		subtitle: "V1 — 2027-nji ýylyň martynda pilot kärhanalar bilen işe girizilýän özen. Aşakdaky her bölüm üçin ekran dizaýny we serwer tarapynyň işlenip düzülmegi dowam edýär.",
		items: [
			{ icon: "fas fa-file-invoice", title: "Satuw we hasap-faktura", text: "Klawiatura bilen çalt hasap-faktura ýazmak, satuwyň yzyna gaýtarylmagy, e-Fatura ýagdaýy." },
			{ icon: "fas fa-address-book", title: "Kontragentler we töleg ýygnamak", text: "Kontragent kartasy, hasap göçürmesi, bergileriň möhlet seljermesi, töleg ýygnamak we tölegler." },
			{ icon: "fas fa-boxes-stacked", title: "Ätiýaçlyk we ammar", text: "Harytlar, görnüşler, ammarlar arasynda geçirim, inwentarizasiýa, haryt kabul etmek we iberiş." },
			{ icon: "fas fa-cart-shopping", title: "Satyn alyş", text: "Satyn alyş hasap-fakturasy, gijä galyp gelen hasap-fakturanyň dogry döwre ýazylmagy." },
			{ icon: "fas fa-building-columns", title: "Bank we kassa", text: "Göçürmäni import etmek, gabat getirme düzgünleri, komissiýa ýazgysy." },
			{ icon: "fas fa-book", title: "Buhgalteriýa", text: "Žurnal, aýlanma-saldo wedomosty, GBS hasaplaşyk ýazgysy, döwri gulplamak." },
			{ icon: "fas fa-chart-simple", title: "Hasabatlar we Sora", text: "Taýýar hasabatlar we maglumatlaryňyza adaty dilde sorag." },
			{ icon: "fas fa-mobile-screen", title: "Meýdan ekranlary", text: "Telefonda ştrih-kod bilen haryt kabul etmek, iberiş we inwentarizasiýa." },
		],
		edoc_note: "e-Fatura: V1-de resminamalar GİB (Türkiýäniň Girdejiler dolandyryşy) portalyna el bilen ýüklenýär we ERP-de \"portala ýüklendi\" diýip yzarlanýar. Integrator bilen baglanyşyk indiki wersiýada bolar.",
	},
	agents,
	tour,
	modules,
	roadmap: {
		eyebrow: "Ýol kartasy",
		title: "Häzir nirede",
		steps: [
			{ when: "Häzir", title: "Özen we ekranlar", text: "Serwer tarapy we V1 ekranlary işlenip düzülýär; agent binýady taslandy." },
			{ when: "Pilot", title: "Pilot kärhanalar", text: "Az sanly kärhana bilen hakyky maglumatlarda synag." },
			{ when: "Mart 2027", title: "V1", text: "ERP özeni we birinji tapgyryň agentleri bilen işe girizmek." },
			{ when: "Soňra", title: "Modullar", text: "Meýdan satuwy, Ammar, Iberiş, Satyn alyş we beýleki modullar, pilotlaryň zerurlygyna görä yzygiderli." },
		],
	},
	faq_title: "Köp berilýän soraglar",
	faq: [
		{ q: "ERP-ni häzir ulanyp bolýarmy?", a: "Entek ýok. AgotaSoft ERP pilot tapgyrynda; V1 2027-nji ýylyň martynda çykar. Irki elýeterlilik üçin biz bilen habarlaşyp bilersiňiz." },
		{ q: "Bahasy näçe?", a: "Baha pilotdan soň yglan ediler. Häzirki wagtda töleg almaýarys." },
		{ q: "AI meniň ýerime ýazgy ýazarmy?", a: "Ýok. Agentler teklip taýýarlaýar; hasap kitabyna ýazmak üçin hemişe ygtyýarly adamyň tassyklamasy gerek." },
		{ q: "Maglumatlarym nirede saklanýar we olary kim görýär?", a: "Her kompaniýanyň maglumatlary beýlekilerden aýry saklanýar, elýeterlilik rol hukuklary bilen çäklendirilýär. Jikme-jiklikler Howpsuzlyk sahypasynda." },
		{ q: "Häzirki programmamdan geçip bilerinmi?", a: "Açylyş galyndylaryny we ýapylmadyk ýazgylary geçirmek V1-iň maksatlarynyň hatarynda. Ulanýan programmaňyzy formda görkeziň." },
	],
	cta,
};

const musavir = {
	title: "Maliýe maslahatçylary (SMMM) üçin AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 Mart 2027",
		title: "Müşderiňiziň aýy size taýýar gelsin.",
		subtitle: "Ýapyş agenti aý ahyrynyň işlerini sanawa düzýär, deslapky barlag ýalňyşlary döwür ýapylmazdan öň görkezýär, ýetmeýän resminamalary müşderä ýatladýar. Siz belligiňizi galdyrýarsyňyz, müşderi ony öz ekranynda görýär.",
		cta_primary: "Maslahatçy pilodyna goşulyň",
		cta_primary_url: "/contact-us?urun=agota-musavir#demo",
		image: "/images/ai/musavir.png",
		image_alt: "Maslahatçy ekrany: müşderiniň döwür ýagdaýy, deslapky barlag we bellikler",
		caption: "Dizaýnyň deslapky görnüşi · mysal maglumat",
	},
	features_eyebrow: "Näme bar",
	features_title: "Döwrüň ahyryndaky işi bölek-bölek däl, bütinleýin guraň.",
	features: [
		{ icon: "fas fa-list-check", title: "Ýapyş sanawy", text: "Deňleşdirme, bank gabat getirmesi, walýuta kursy boýunça gaýtadan bahalandyrma we KDV barlagynyň ýagdaýy bir sanawda.", status: "V1-de" },
		{ icon: "fas fa-magnifying-glass", title: "Deslapky barlag", text: "Kontragentsiz ýazgy, ýetmeýän resminama goşundysy, deňagramsyz ýazgy ýaly ýalňyşlar döwür ýapylmazdan öň sanawa çykarylýar.", status: "V1-de" },
		{ icon: "fas fa-comment-dots", title: "Maslahatçynyň bellikleri", text: "Ýazga ýa-da döwre bellik galdyrýarsyňyz; müşderi ony öz ekranynda görýär we jogap berýär.", status: "V1-de" },
		{ icon: "fas fa-file-export", title: "Eksport", text: "Žurnal umumy formatda faýl görnüşinde eksport edilýär; deňagramsyz ýazgy bar bolsa faýl döredilmeýär.", status: "V1-de" },
		{ icon: "fas fa-paper-plane", title: "Ýetmeýän resminamalar barada ýatlatma", text: "Ýapyş agenti ýetmeýän resminamalary sanawa düzýär we müşderä ýatlatmany siziň tassyklamaňyz bilen iberýär.", status: "Işlenip düzülýär" },
		{ icon: "fas fa-right-left", title: "Luca, Logo, Mikro formatlary", text: "Maksat programmaňyza göni eksport. Hakyky import faýlynyň mysalyna garaşýarys.", status: "Ýakynda" },
		{ icon: "fas fa-table-cells", title: "Köp müşderili panel", text: "Ähli müşderileriň döwür ýagdaýy, deslapky barlag ýalňyşlary we açyk bellikleri bir ekranda.", status: "Ýol kartasy" },
		{ icon: "fas fa-lock", title: "Deklarasiýa gulpy", text: "Maslahatçynyň gulplan döwri onuň tassyklamasy we sebäbi bolmasa açylyp bilinmeýär.", status: "Ýol kartasy" },
	],
	access: {
		title: "Maslahatçynyň maglumatlaryny kim görýär",
		text: "Deslapky barlag netijelerini we maslahatçynyň belliklerini diňe kärhananyň eýesi, dolandyryjy, buhgalter we maslahatçy rollary görýär. Satuw we satyn alyş ulanyjylary üçin olar ýapyk.",
	},
	sample: {
		title: "Mysal faýlyňyz bilen bize kömek ediň",
		text: "Luca, Logo ýa-da Mikro programmasyna import edýän hakyky faýlyňyzyň mysaly eksport formatyny dogry gurmaga mümkinçilik berýär. Şahsy maglumatsyz mysal ýeterlik.",
		button: "Biz bilen habarlaşyň",
		url: "/contact-us?urun=agota-musavir#demo",
	},
	cta: {
		title: "Maslahatçy pilodyna goşulyň.",
		text: "Müşderileriňiziň biri bilen V1-i bilelikde synap görüň. Töleg alynmaýar.",
		button: "Biz bilen habarlaşyň",
		url: "/contact-us?urun=agota-musavir#demo",
	},
};

const guvenlik = {
	title: "Howpsuzlyk we KVKK",
	hero: {
		badge: "Howpsuzlyk",
		title: "Ynam sözde däl, dizaýnda.",
		subtitle: "AgotaSoft ERP-de nämäniň nähili goralýandygyny we nämäni entek etmändigimizi açyk ýazýarys.",
	},
	principles_title: "Nähili taslandy",
	principles: [
		{ icon: "fas fa-user-check", title: "Tassyklamasyz ýazmaýar", text: "AI teklipleri ygtyýarly adamyň tassyklamasy bolmasa hasap kitabyna ýazylmaýar. Awtomatik hereketler adatça öçürilen." },
		{ icon: "fas fa-link", title: "Üýtgedilmeýän audit žurnaly", text: "Her amal kimiň we haçan edendigi bilen ýazylýar. Ýazgylar zynjyrlaýyn hesh bilen goralýar; soňra üýtgedilse, bu ýüze çykýar." },
		{ icon: "fas fa-book", title: "Tassyklanan ýazgy üýtgemeýär", text: "Tassyklanan žurnal ýazgysy üýtgedilmeýär we pozulmaýar; düzediş ters ýazgy bilen edilýär. Ýapyk döwür sebäpsiz açylmaýar." },
		{ icon: "fas fa-user-shield", title: "Rol hukuklary", text: "Her ulanyjy diňe öz roluna rugsat berlen ekranlary we amallary görýär. Duýgur hukuklar aýratyn berilmese, ulanyja degişli edilmeýär." },
		{ icon: "fas fa-layer-group", title: "Kompaniýalaryň arasynda izolýasiýa", text: "Her guramanyň maglumatlary aýry shemada we setir derejesindäki howpsuzlyk bilen saklanýar. Izolýasiýa synaglary her üýtgeşmede awtomatik işleýär." },
		{ icon: "fas fa-eye-slash", title: "AI-a iberilýän maglumatlar", text: "Şahsy maglumatlar modele iberilmezden öň maskalanýar. Model üpjünçisi we serhetara geçirim boýunça hukuk seljermesi tamamlanýança AI aýratynlyklary açylmaýar." },
	],
	kvkk: {
		title: "KVKK (Türkiýäniň şahsy maglumatlary goramak baradaky kanuny)",
		text: "Maglumat dolandyryjysy, maglumatlary işlemegiň maksatlary we siziň hukuklaryňyz Gizlinlik syýasatynda beýan edilýär. ERP üçin aýratyn maglumat beriş haty pilot başlamazdan öň çap ediler.",
		link_label: "Gizlinlik syýasaty",
		link: "/privacy-policy",
	},
	todo: {
		title: "Entek etmedik işlerimiz",
		items: [
			"Garaşsyz aralaşma synagy V1-den öň geçiriler.",
			"Ätiýaçlyk nusga almak we dikeltmek boýunça türgenleşik işe girizilmezden öň tamamlanar.",
			"Bizde hiç hili howpsuzlyk sertifikaty ýok; bolmadyk sertifikaty bardyr öýdüp aýtmaýarys.",
		],
	},
	cta: {
		title: "Soragyňyz barmy?",
		text: "Howpsuzlyk we maglumatlary işlemek baradaky soraglaryňyzy ýazyň, jogap bereris.",
		button: "Biz bilen habarlaşyň",
		url: "/contact-us?urun=erp#demo",
	},
};

export default { home_ai: homeAi, erp_ai: erpAi, musavir, guvenlik };

export const meta = {
	home: {
		title: "AgotaSoft ERP | Tassyklamasyz hiç zat ýazmaýan AI esasly ERP",
		description: "AgotaSoft ERP-de agentler bank, e-resminama, töleg ýygnamak we aý ahyry işlerini taýýarlaýar; siz tassyklaýarsyňyz. Pilot tapgyrynda, V1 Mart 2027.",
	},
	erp: {
		title: "AgotaSoft ERP | AI esasly ERP: agentler taýýarlaýar, siz tassyklaýarsyňyz",
		description: "Satuw, ätiýaçlyk, satyn alyş, bank we buhgalteriýa bir ulgamda; gaýtalanýan işleri agentler taýýarlaýar. V1-iň çägi, ekranlar we ýol kartasy. Pilot · V1 Mart 2027.",
	},
	musavir: {
		title: "Maliýe maslahatçylary üçin AgotaSoft ERP | Müşderiňiziň aýy taýýar",
		description: "Ýapyş sanawy, deslapky barlag, maslahatçynyň bellikleri we eksport. AgotaSoft ERP maslahatçy pilody, V1 Mart 2027.",
	},
	guvenlik: {
		title: "Howpsuzlyk we gizlinlik | AgotaSoft ERP",
		description: "AgotaSoft ERP maglumatlaryňyzy nähili goraýar: tassyklama ýörelgesi, audit žurnaly, rol hukuklary, izolýasiýa. Entek näme edilmedik, ony hem açyk ýazýarys.",
	},
};
