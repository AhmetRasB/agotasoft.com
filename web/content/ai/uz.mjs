// UZ (Latin) content for the AI-native pages.
const contact = "/contact-us?urun=erp#demo";

const agents = {
	eyebrow: "Agentlar",
	title: "Birinchi to'lqin agentlari",
	subtitle: "Har bir agent bitta ishni o'z zimmasiga oladi: ma'lumotni yig'adi, taklifni tayyorlaydi va asosini yozib qo'yadi. Qaror sizda qoladi.",
	badge: "Ishlab chiqilmoqda",
	trigger_label: "Qachon ishga tushadi",
	prepares_label: "Nima tayyorlaydi",
	approval_label: "Tasdiqlash",
	items: [
		{ key: "banka", icon: "fas fa-building-columns", title: "Bank agenti", text: "Bank operatsiyalarini hisob-fakturalar va kontragentlar bilan solishtiradi.", trigger: "Bank ko'chirmasi import qilinganda", prepares: "Moslashtirish takliflari, xarajat va komissiya yozuvi qoralamasi", approval: "Siz tasdiqlaganingizdan keyin saqlanadi; qoidaga mos operatsiyalar ommaviy tasdiqlashga keladi" },
		{ key: "ebelge", icon: "fas fa-file-invoice", title: "Kiruvchi e-hujjat agenti", text: "Kiruvchi e-Fatura (elektron hisob-faktura) va cheklarni o'qib, yozuvni tayyorlaydi.", trigger: "Kiruvchi qutiga e-Fatura, e-Arşiv hisob-fakturasi yoki chek tushganda", prepares: "Hisob kodlari ko'rsatilgan jurnal yozuvi taklifi, tovar kartochkasi bilan moslik, takroriy hujjat haqida ogohlantirish", approval: "Taklif qilingan yozuvni ko'rib chiqasiz va «Tasdiqlash va saqlash» tugmasini bosasiz" },
		{ key: "kapanis", icon: "fas fa-calendar-check", title: "Davrni yopish va maslahatchi agenti", text: "Oy oxirini SMMM (moliyaviy maslahatchi) uchun tayyorlaydi.", trigger: "Davr oxiri yaqinlashganda yoki maslahatchi izoh qoldirganda", prepares: "Yopish nazorat ro'yxati, KDV (QQS) hisob-kitobini oldindan ko'rish, yetishmayotgan hujjatlar ro'yxati", approval: "Davrni faqat vakolatli shaxs yopadi" },
		{ key: "tahsilat", icon: "fas fa-hand-holding-dollar", title: "To'lovlarni undirish agenti", text: "Muddati kelgan debitorlik qarzini eslatadi va to'lov va'dasini kuzatib boradi.", trigger: "To'lov muddati kelganda va mijoz javob berganda", prepares: "Bosqichma-bosqich eslatma xabari, to'lov va'dasi yozuvi, savdo vakili uchun tashrif vazifasi", approval: "Har bir xabar sizning tasdig'ingiz bilan yuboriladi" },
	],
	next: { badge: "Keyingi to'lqin", title: "Shartli buyurtma agenti", text: "Tovar qoldig'i chegaradan pastga tushganda va narx shartingiz bajarilganda buyurtma qoralamasini tayyorlaydi." },
	principle_title: "Tamoyil",
	principle: "Agentlar tasdiqsiz daftarga yozmaydi. Har bir taklif asosi va daftarga ta'siri bilan keladi. Har bir amal kim tasdiqlagani bilan birga audit jurnaliga yoziladi; kerak bo'lsa, teskari yozuv (storno) bilan bekor qilinadi.",
};

const tour = {
	eyebrow: "Mahsulot bilan tanishuv",
	title: "Ekranlar V1 dizaynidan",
	subtitle: "Ofisda klaviatura bilan, joylarda telefon bilan. Quyidagi tasvirlar V1 dizaynidan olingan va namunaviy ma'lumotlarni o'z ichiga oladi.",
	caption: "Dizayn namoyishi · namunaviy ma'lumotlar",
	tabs: [
		{ key: "gelen", label: "Kiruvchi quti", image: "/images/ai/gelen-kutusu.png", alt: "Kiruvchi quti ekrani: kiruvchi e-Fatura uchun taklif qilingan jurnal yozuvi va uning asosi", text: "Kiruvchi hujjat uchun taklif qilingan yozuv, uning asosi va o'xshash oldingi yozuvlar bitta ekranda." },
		{ key: "banka", label: "Bank", image: "/images/ai/banka.png", alt: "Bank ekrani: bank operatsiyalari va moslashtirish takliflari", text: "Chapda operatsiyalar, o'ngda moslashtirish takliflari. Qoidaga moslari ommaviy tasdiqlashga keladi." },
		{ key: "sor", label: "So'rang", image: "/images/ai/sor.png", alt: "So'rang ekrani: oddiy tildagi savol va jadval ko'rinishidagi javob", text: "Ma'lumotlaringizga oddiy tilda savol bering; javob hisob-kitob manbasi bilan keladi." },
		{ key: "aysonu", label: "Oy oxiri", image: "/images/ai/ay-sonu.png", alt: "Oy oxirini yopish ekrani: nazorat ro'yxati va holatlar", text: "Yopish ro'yxati nima tugaganini va nima kutayotganini ko'rsatadi." },
		{ key: "mobil", label: "Mobil tasdiqlash", image: "/images/ai/onaylar-mobil.png", alt: "Telefondagi tasdiqlash navbati ekrani", text: "Biznes egasi tasdiqni telefondan beradi; har bir kartochkada daftarga ta'siri yozilgan.", mobile: true },
	],
};

const modules = {
	eyebrow: "Modullar",
	title: "Bitta ERP, ehtiyojga qarab yoqiladigan modullar",
	subtitle: "Qo'shimcha mahsulotlarimiz alohida dasturlar emas, balki o'sha ERPning litsenziyalangan modullari. Yagona ma'lumotlar bazasi, yagona ruxsatlar tizimi, bir xil agent infratuzilmasi.",
	core_title: "ERP yadrosi",
	core_badge: "V1 da",
	core: [
		"Sotuv hisob-fakturasi va klaviatura bilan tez hisob-faktura chiqarish",
		"Kontragentlar, to'lovlarni undirish va to'lovlar",
		"Mahsulot, tovar qoldig'i, ombor va inventarizatsiya",
		"Xarid hisob-fakturalari va tovar qabuli",
		"Bank va kassa operatsiyalarini moslashtirish",
		"Jurnal, aylanma qaydnoma va QQS hisob-kitobi",
		"Hisobotlar va So'rang",
		"Maslahatchi uchun eksport",
		"Shtrix-kodli dala ekranlari",
	],
	roadmap_badge: "Yo'l xaritasi",
	groups: [
		{ name: "Sotuv va dala ishlari", items: [{ name: "Savdo vakili", slug: "agota-plasiyer" }, { name: "Tijorat taklifi", slug: "agota-teklif" }, { name: "Buyurtma", slug: "agota-siparis" }, { name: "Diler portali", slug: "agota-bayi" }] },
		{ name: "Ombor va logistika", items: [{ name: "Ombor", slug: "agota-depo" }, { name: "Jo'natish", slug: "agota-sevk" }, { name: "StokSenk", slug: "agota-stoksenk" }] },
		{ name: "Xarid", items: [{ name: "Xarid", slug: "agota-satinal" }, { name: "Talabnoma", slug: "agota-talep" }, { name: "Yetkazib beruvchilar", slug: "agota-tedarikci" }, { name: "Tannarx", slug: "agota-maliyet" }] },
		{ name: "Moliya", items: [{ name: "Bank", slug: "agota-banka" }, { name: "To'lovlarni undirish", slug: "agota-tahsilat" }, { name: "Chek va veksellar", slug: "agota-cek" }] },
		{ name: "Ishlab chiqarish", items: [{ name: "Ishlab chiqarish", slug: "agota-uretim" }, { name: "Ustaxona", slug: "agota-atolye" }] },
		{ name: "Maslahatchi va tasdiqlash", items: [{ name: "Maslahatchi", slug: "agota-musavir" }, { name: "Tasdiqlash", slug: "agota-onay" }, { name: "Ish haqi", slug: "agota-bordro" }] },
	],
	note: "Yo'l xaritasidagi modullar ishlab chiqish bosqichida; ular uchun sana bermaymiz. Navbat pilot korxonalar ehtiyojiga qarab belgilanadi.",
};

const cta = {
	title: "Pilot korxonalardan biri bo'ling.",
	text: "V1 ni cheklangan miqdordagi korxonalar bilan birgalikda ishga tushiryapmiz. To'lov olinmaydi; shaklni to'ldiring, biz sizga qo'ng'iroq qilamiz.",
	button: "Biz bilan bog'laning",
	url: contact,
};

const homeAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 2027-yil mart",
		title: "Tasdiqsiz birorta qator ham yozmaydigan ERP.",
		subtitle: "AgotaSoft ERPda agentlar bank, e-hujjat, to'lovlarni undirish va oy oxiri ishlarini tayyorlaydi. Siz tasdiqlaysiz va saqlashdan oldin daftarga ta'sirini ko'rasiz.",
		cta_primary: "Erta kirish uchun bog'laning",
		cta_primary_url: contact,
		cta_secondary: "Agentlarni ko'rish",
		cta_secondary_url: "#ajanlar",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP umumiy ko'rinish ekrani: kassa, debitorlik va kreditorlik qarzlari, kutilayotgan ishlar",
		caption: "Dizayn namoyishi · namunaviy ma'lumotlar",
		queue: {
			title: "Tasdiqlash navbati",
			count: "3 ta taklif",
			approve: "Tasdiqlash",
			items: [
				{ agent: "Bank", text: "14 ta tushum 14 ta hisob-faktura bilan moslashtirildi" },
				{ agent: "e-Hujjat", text: "Kuzey Ambalaj · xarid hisob-fakturasi yozuvi" },
				{ agent: "Undirish", text: "Deniz Yapı'ga 2-eslatma" },
			],
		},
		ledger: {
			title: "Daftarga ta'siri",
			subtitle: "Taklif qilingan jurnal yozuvi · tasdiqlangach yoziladi",
			account: "Hisob",
			debit: "Debet",
			credit: "Kredit",
			lines: [
				{ code: "153.01", name: "Tovarlar", debit: "72.000,00", credit: "" },
				{ code: "191.01", name: "Hisobga olinadigan QQS", debit: "14.400,00", credit: "" },
				{ code: "320", name: "Yetkazib beruvchilar · Kuzey Ambalaj", debit: "", credit: "86.400,00" },
			],
			total: "Yozuv muvozanatda",
		},
		ask: {
			title: "So'rang",
			question: "Bu oy kim eng kech to'ladi?",
			answer: "Deniz Yapı: o'rtacha 23 kun kechikish, ochiq qoldiq ₺48.200. Manba: kontragent ko'chirmasi, 1–30-noyabr.",
		},
	},
	how: {
		eyebrow: "Qanday ishlaydi",
		title: "Agent tayyorlaydi, siz qaror qilasiz",
		steps: [
			{ title: "Agent tayyorlaydi", text: "Bank operatsiyasi, kiruvchi hisob-faktura yoki to'lov muddati kelganda tegishli agent ishni o'z zimmasiga oladi va taklif tayyorlaydi." },
			{ title: "Siz tasdiqlaysiz", text: "Taklif asosi bilan birga tasdiqlash navbatiga tushadi. Uni tahrirlaysiz, tasdiqlaysiz yoki rad etasiz." },
			{ title: "Ta'siri ko'rinadi", text: "Saqlashdan oldin daftarga ta'sirini ko'rasiz. Har bir tasdiq audit jurnaliga yoziladi; kerak bo'lsa, teskari yozuv bilan bekor qilinadi." },
		],
	},
	agents,
	tour,
	modules,
	trust: {
		cards: [
			{ eyebrow: "Moliyaviy maslahatchilar uchun", title: "Mijozingizning oyi sizga tayyor holda kelsin", text: "Yopish ro'yxati, oldindan tekshiruv va eksport. Maslahatchi izohlari mijozning ekranida ko'rinadi.", link_label: "Maslahatchilar sahifasi", link: "/musavir" },
			{ eyebrow: "Xavfsizlik va KVKK", title: "Nima qilganimizni va nimani hali qilmaganimizni yozamiz", text: "Tasdiqlash tamoyili, audit jurnali, rol ruxsatlari va kompaniyalar o'rtasida ma'lumotlar izolyatsiyasi.", link_label: "Xavfsizlik sahifasi", link: "/guvenlik" },
		],
	},
	ready: {
		eyebrow: "Bugun foydalanish mumkin",
		title: "Ishga tushirilgan mahsulotlarimiz",
		subtitle: "ERP pilot bosqichida ekan, bu mahsulotlardan hoziroq foydalanishingiz mumkin.",
		beta: "Beta",
		items: [
			{ name: "AgotaSoft Ön Muhasebe", tagline: "Hisob-faktura, kontragentlar va shtrix-kod bilan sotuv", href: "/pre-accounting" },
			{ name: "Kârlılık.NET", tagline: "Marketpleys sotuvchilari uchun haqiqiy sof foyda", href: "/karlilik" },
			{ name: "QR Menü", tagline: "Stoldan buyurtma va hisob", href: "/adisyon-qr" },
			{ name: "Cepte Ne Var", tagline: "WhatsApp orqali xarajat va byudjet bo'yicha maslahatchi", href: "https://ceptenevar.com", external: true },
			{ name: "Görevim Ne", tagline: "Messenjer orqali vazifalarni boshqarish", href: "https://gorevimne.com", external: true, beta: true },
		],
	},
	cta,
};

const erpAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 2027-yil mart",
		title: "AI-native ERP: agentlar tayyorlaydi, siz tasdiqlaysiz.",
		subtitle: "Sotuv, ombor, xarid, bank va buxgalteriya bitta tizimda. Takrorlanadigan ishlarni agentlar tayyorlaydi; sizning tasdig'ingizsiz daftarga hech narsa yozilmaydi.",
		cta_primary: "Erta kirish uchun bog'laning",
		cta_primary_url: contact,
		cta_secondary: "V1 qamrovi",
		cta_secondary_url: "#kapsam",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP umumiy ko'rinish ekrani",
		caption: "Dizayn namoyishi · namunaviy ma'lumotlar",
	},
	scope: {
		eyebrow: "V1 qamrovi",
		title: "V1 da nimalar bor",
		subtitle: "V1 — 2027-yil martida pilot korxonalar bilan ishga tushadigan yadro. Quyidagi har bir band uchun ekran dizayni va server qismini ishlab chiqish davom etmoqda.",
		items: [
			{ icon: "fas fa-file-invoice", title: "Sotuv va hisob-faktura", text: "Klaviatura bilan tez hisob-faktura chiqarish, sotuv qaytarilishi, e-Fatura holati." },
			{ icon: "fas fa-address-book", title: "Kontragentlar va undirish", text: "Kontragent kartochkasi, ko'chirma, qarzlarni muddat bo'yicha tahlil qilish, tushum va to'lovlar." },
			{ icon: "fas fa-boxes-stacked", title: "Tovar va ombor", text: "Mahsulot, variantlar, omborlararo ko'chirish, inventarizatsiya, tovar qabuli va jo'natish." },
			{ icon: "fas fa-cart-shopping", title: "Xarid", text: "Xarid hisob-fakturasi, kech kelgan hisob-fakturani to'g'ri davrga yozish." },
			{ icon: "fas fa-building-columns", title: "Bank va kassa", text: "Ko'chirmani import qilish, moslashtirish qoidalari, komissiya yozuvi." },
			{ icon: "fas fa-book", title: "Buxgalteriya", text: "Jurnal, aylanma qaydnoma, QQS hisob-kitobi yozuvi, davr qulfi." },
			{ icon: "fas fa-chart-simple", title: "Hisobotlar va So'rang", text: "Tayyor hisobotlar va ma'lumotlaringizga oddiy tilda savol berish." },
			{ icon: "fas fa-mobile-screen", title: "Dala ekranlari", text: "Telefonda shtrix-kod bilan tovar qabuli, jo'natish va inventarizatsiya." },
		],
		edoc_note: "e-Fatura: V1 da hujjatlar GİB (Turkiya soliq ma'muriyati) portaliga qo'lda yuklanadi va ERPda «portalga yuklandi» deb kuzatiladi. Integrator ulanishi keyingi versiyada bo'ladi.",
	},
	agents,
	tour,
	modules,
	roadmap: {
		eyebrow: "Yo'l xaritasi",
		title: "Qayerdamiz",
		steps: [
			{ when: "Bugun", title: "Yadro va ekranlar", text: "Server qismi va V1 ekranlari ishlab chiqilmoqda; agent infratuzilmasi loyihalangan." },
			{ when: "Pilot", title: "Pilot korxonalar", text: "Cheklangan miqdordagi korxonalar bilan haqiqiy ma'lumotlarda sinov." },
			{ when: "2027-yil mart", title: "V1", text: "ERP yadrosi va birinchi to'lqin agentlari bilan ishga tushirish." },
			{ when: "Keyinroq", title: "Modullar", text: "Savdo vakili, Ombor, Jo'natish, Xarid va boshqa modullar, pilot ehtiyojiga qarab navbat bilan." },
		],
	},
	faq_title: "Ko'p so'raladigan savollar",
	faq: [
		{ q: "ERPdan bugun foydalana olamanmi?", a: "Hozircha yo'q. AgotaSoft ERP pilot bosqichida; V1 2027-yil martida chiqadi. Erta kirish uchun biz bilan bog'lanishingiz mumkin." },
		{ q: "Narxi qancha?", a: "Narx pilotdan keyin e'lon qilinadi. Hozir to'lov olmayapmiz." },
		{ q: "AI men uchun yozuv kiritadimi?", a: "Yo'q. Agentlar taklif tayyorlaydi; daftarga yozish uchun har doim vakolatli shaxsning tasdig'i kerak." },
		{ q: "Ma'lumotlarim qayerda va ularni kim ko'radi?", a: "Har bir kompaniyaning ma'lumotlari boshqalaridan alohida saqlanadi, kirish rol ruxsatlari bilan cheklanadi. Batafsil ma'lumot Xavfsizlik sahifasida." },
		{ q: "Hozirgi dasturimdan o'ta olamanmi?", a: "Boshlang'ich qoldiqlar va ochiq pozitsiyalarni ko'chirish V1 maqsadlari qatoriga kiradi. Qaysi dasturdan foydalanayotganingizni shaklda ko'rsating." },
	],
	cta,
};

const musavir = {
	title: "Moliyaviy maslahatchilar uchun AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 2027-yil mart",
		title: "Mijozingizning oyi sizga tayyor holda kelsin.",
		subtitle: "Yopish agenti oy oxiri ishlarini ro'yxatga oladi, oldindan tekshiruv xatolarni davr yopilishidan oldin ko'rsatadi, yetishmayotgan hujjatlarni mijozga eslatadi. Siz izoh qoldirasiz, mijoz uni o'z ekranida ko'radi.",
		cta_primary: "Maslahatchilar pilotiga qo'shiling",
		cta_primary_url: "/contact-us?urun=agota-musavir#demo",
		image: "/images/ai/musavir.png",
		image_alt: "Maslahatchi ekrani: mijozning davr holati, oldindan tekshiruv va izohlar",
		caption: "Dizayn namoyishi · namunaviy ma'lumotlar",
	},
	features_eyebrow: "Nimalar bor",
	features_title: "Davr oxiri ishini bo'laklab emas, yaxlit tashkil qiling.",
	features: [
		{ icon: "fas fa-list-check", title: "Yopish ro'yxati", text: "Solishtirma dalolatnoma, bank moslashtirish, valyuta qayta baholash va QQS tekshiruvi holati bitta ro'yxatda.", status: "V1 da" },
		{ icon: "fas fa-magnifying-glass", title: "Oldindan tekshiruv", text: "Kontragentsiz yozuv, ilova qilinmagan hujjat, muvozanatsiz yozuv kabi xatolar davr yopilishidan oldin ro'yxatga olinadi.", status: "V1 da" },
		{ icon: "fas fa-comment-dots", title: "Maslahatchi izohlari", text: "Yozuvga yoki davrga izoh qoldirasiz; mijoz uni o'z ekranida ko'radi va javob beradi.", status: "V1 da" },
		{ icon: "fas fa-file-export", title: "Eksport", text: "Jurnal umumiy formatdagi fayl sifatida eksport qilinadi; muvozanatsiz yozuv bo'lsa, fayl yaratilmaydi.", status: "V1 da" },
		{ icon: "fas fa-paper-plane", title: "Yetishmayotgan hujjatlar haqida eslatma", text: "Yopish agenti yetishmayotgan hujjatlarni ro'yxatga oladi va mijozga eslatmani sizning tasdig'ingiz bilan yuboradi.", status: "Ishlab chiqilmoqda" },
		{ icon: "fas fa-right-left", title: "Luca, Logo, Mikro formatlari", text: "Maqsadli dasturingizga to'g'ridan-to'g'ri eksport. Haqiqiy import namunasini kutyapmiz.", status: "Tez orada" },
		{ icon: "fas fa-table-cells", title: "Ko'p mijozli panel", text: "Barcha mijozlarning davr holati, oldindan tekshiruv xatolari va ochiq izohlari bitta ekranda.", status: "Yo'l xaritasi" },
		{ icon: "fas fa-lock", title: "Deklaratsiya qulfi", text: "Maslahatchi qulflagan davr uning tasdig'i va asoslantirilgan sababsiz ochilmaydi.", status: "Yo'l xaritasi" },
	],
	access: {
		title: "Maslahatchi ma'lumotlarini kim ko'ra oladi",
		text: "Oldindan tekshiruv natijalari va maslahatchi izohlarini faqat biznes egasi, administrator, buxgalter va maslahatchi rollari ko'radi. Sotuv va xarid foydalanuvchilari uchun yopiq.",
	},
	sample: {
		title: "Namuna fayl bilan bizga yordam bering",
		text: "Luca, Logo yoki Mikro dasturiga import qiladigan haqiqiy fayl namunasi eksport formatini to'g'ri qurishimizga yordam beradi. Shaxsiy ma'lumotlarsiz namuna yetarli.",
		button: "Biz bilan bog'laning",
		url: "/contact-us?urun=agota-musavir#demo",
	},
	cta: {
		title: "Maslahatchilar pilotiga qo'shiling.",
		text: "V1 ni mijozlaringizdan biri bilan birgalikda sinab ko'ring. To'lov olinmaydi.",
		button: "Biz bilan bog'laning",
		url: "/contact-us?urun=agota-musavir#demo",
	},
};

const guvenlik = {
	title: "Xavfsizlik va KVKK",
	hero: {
		badge: "Xavfsizlik",
		title: "Ishonch va'da bilan emas, dizayn bilan.",
		subtitle: "AgotaSoft ERPda nima qanday himoyalanganini va nimani hali qilmaganimizni ochiq yozamiz.",
	},
	principles_title: "Qanday loyihalangan",
	principles: [
		{ icon: "fas fa-user-check", title: "Tasdiqsiz yozilmaydi", text: "AI takliflari vakolatli shaxsning tasdig'isiz daftarga yozilmaydi. Avtomatik amallar sukut bo'yicha o'chirilgan." },
		{ icon: "fas fa-link", title: "O'zgartirib bo'lmaydigan audit jurnali", text: "Har bir amal kim va qachon bajargani bilan yoziladi. Yozuvlar zanjirli xesh bilan himoyalangan; keyinchalik o'zgartirilsa, bu aniqlanadi." },
		{ icon: "fas fa-book", title: "Tasdiqlangan yozuv o'zgarmaydi", text: "Tasdiqlangan jurnal yozuvlari tahrirlanmaydi va o'chirilmaydi; tuzatish teskari yozuv bilan qilinadi. Yopilgan davr asossiz ochilmaydi." },
		{ icon: "fas fa-user-shield", title: "Rol ruxsatlari", text: "Har bir foydalanuvchi faqat roli ruxsat bergan ekran va amallarni ko'radi. Maxfiy ruxsatlar aniq berilmaguncha amal qilmaydi." },
		{ icon: "fas fa-layer-group", title: "Kompaniyalar o'rtasida izolyatsiya", text: "Har bir tashkilotning ma'lumotlari alohida sxemada va qator darajasidagi xavfsizlik bilan saqlanadi. Izolyatsiya testlari har bir o'zgarishda avtomatik ishga tushadi." },
		{ icon: "fas fa-eye-slash", title: "AIga yuboriladigan ma'lumotlar", text: "Shaxsiy ma'lumotlar modelga yuborilishidan oldin niqoblanadi. Model provayderi va xorijga uzatish bo'yicha huquqiy baholash tugamaguncha AI funksiyalari yoqilmaydi." },
	],
	kvkk: {
		title: "KVKK (Turkiyaning shaxsiy ma'lumotlarni himoya qilish qonuni)",
		text: "Ma'lumotlar operatori, qayta ishlash maqsadlari va huquqlaringiz Maxfiylik siyosatida keltirilgan. ERPga oid maxsus xabarnoma pilot boshlanishidan oldin e'lon qilinadi.",
		link_label: "Maxfiylik siyosati",
		link: "/privacy-policy",
	},
	todo: {
		title: "Hali qilmaganlarimiz",
		items: [
			"Mustaqil penetratsion test V1 dan oldin o'tkaziladi.",
			"Zaxira nusxa olish va tiklash mashqi ishga tushirishdan oldin yakunlanadi.",
			"Bizda hech qanday xavfsizlik sertifikati yo'q; mavjud bo'lmagan sertifikatni da'vo qilmaymiz.",
		],
	},
	cta: {
		title: "Savolingiz bormi?",
		text: "Xavfsizlik va ma'lumotlarni qayta ishlash bo'yicha savollaringizni yozing, javob beramiz.",
		button: "Biz bilan bog'laning",
		url: "/contact-us?urun=erp#demo",
	},
};

export default { home_ai: homeAi, erp_ai: erpAi, musavir, guvenlik };

export const meta = {
	home: {
		title: "AgotaSoft ERP | Tasdiqsiz hech narsa yozmaydigan AI-native ERP",
		description: "AgotaSoft ERPda agentlar bank, e-hujjat, to'lovlarni undirish va oy oxiri ishlarini tayyorlaydi; siz tasdiqlaysiz. Pilot bosqichida, V1 2027-yil martida.",
	},
	erp: {
		title: "AgotaSoft ERP | AI-native ERP: agentlar tayyorlaydi, siz tasdiqlaysiz",
		description: "Sotuv, ombor, xarid, bank va buxgalteriya bitta tizimda; takrorlanadigan ishlarni agentlar tayyorlaydi. V1 qamrovi, ekranlar va yo'l xaritasi. Pilot · V1 2027-yil mart.",
	},
	musavir: {
		title: "Maslahatchilar uchun AgotaSoft ERP | Mijozingizning oyi sizga tayyor",
		description: "Yopish ro'yxati, oldindan tekshiruv, maslahatchi izohlari va eksport. AgotaSoft ERP moliyaviy maslahatchilar piloti, V1 2027-yil martida.",
	},
	guvenlik: {
		title: "Xavfsizlik va KVKK | AgotaSoft ERP: ishonch dizayndan",
		description: "AgotaSoft ERP ma'lumotlaringizni qanday himoya qiladi: tasdiqsiz yozuv yo'q, audit jurnali, rol ruxsatlari, izolyatsiya va hali qilinmagan ishlar ochiq.",
	},
};
