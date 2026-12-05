// UZ (Latin) content for the inner pages rendered by components/ai/AiBlocks.jsx.
// Rule: only what exists is described as existing; everything else carries pilot / tez orada / rejalashtirilmoqda.
const contact = (slug) => `/contact-us?urun=${slug}#demo`;

const soonAside = (extra = []) => [
	{ label: "Holat", value: "Tez orada" },
	{ label: "Sana", value: "Hali aniq emas" },
	...extra,
	{ label: "Narx", value: "E'lon qilinmagan; hozir to'lov olmayapmiz" },
];

export const pages = {
	about_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Istanbul · ikki asoschi",
				title: "Takrorlanadigan ishni agentlarga, qarorni insonga qoldiradigan ERP yaratyapmiz",
				subtitle: "AgotaSoft — Turkiyadagi kichik va o'rta bizneslar uchun AI-native ERP ishlab chiqayotgan ikki kishilik jamoa. Qo'shimcha mahsulotlarimizni o'sha ERPning modullari sifatida loyihalaymiz; ularning ayrimlari bugun ishga tushirilgan.",
				cta_primary: "Biz bilan bog'laning",
				cta_primary_url: "/contact-us",
				cta_secondary: "Jamoa bilan tanishing",
				cta_secondary_url: "/team",
			},
			{
				type: "facts",
				eyebrow: "Qisqacha",
				title: "AgotaSoft haqida bilishingiz kerak bo'lganlar",
				rows: [
					{ label: "Manzil", value: "Istanbul, Usküdar" },
					{ label: "Jamoa", value: "Ikki kishi: asoschi va hammuassis" },
					{ label: "Asosiy mahsulot", value: "AgotaSoft ERP · pilot bosqichida, V1 2027-yil mart" },
					{ label: "Ishga tushirilgan mahsulotlar", value: "Ön Muhasebe, Kârlılık.NET, QR Menü, Cepte Ne Var, Görevim Ne (beta), Planlayalim" },
					{ label: "Tez orada", value: "CRM, LMS, Mobil Barkod va ERP modullari" },
					{ label: "Loyihalar", value: "Uchta buyurtma asosidagi dasturiy loyiha (AgotaSoft ERP emas)" },
					{ label: "To'lov", value: "Hozir to'lov olmayapmiz" },
				],
			},
			{
				type: "features",
				eyebrow: "Qanday ishlaymiz",
				title: "To'rt qoida",
				soft: true,
				items: [
					{ icon: "fas fa-user-check", title: "Avval tasdiq", text: "Agentlar tayyorlaydi, vakolatli shaxs tasdiqlaydi. Tasdiqsiz birorta qator ham yozilmaydi." },
					{ icon: "fas fa-scale-balanced", title: "Bor narsani yozamiz", text: "Saytda faqat ishlayotgan narsani tasvirlaymiz. Ishlab chiqilayotganlari pilot, tez orada yoki yo'l xaritasi belgisi bilan beriladi." },
					{ icon: "fas fa-comments", title: "To'g'ridan-to'g'ri aloqa", text: "O'rtada savdo bo'limi yo'q; savollaringizga asoschilar javob beradi." },
					{ icon: "fas fa-cubes", title: "Yagona yadro", text: "Tarqoq dasturlar o'rniga bitta ERP va uning modullari: umumiy ma'lumotlar, umumiy ruxsatlar, yagona kirish." },
				],
			},
			{
				type: "list",
				title: "Ishtirok etayotgan startap dasturlarimiz",
				text: "Bu dasturlarda ishtirok etish mahsulotlarimiz ma'qullanganini yoki hamkorlik o'rnatilganini anglatmaydi.",
				items: ["Claude for Startups (Anthropic)", "ElevenLabs", "Cloudflare for Startups", "AWS (tez orada)"],
			},
			{
				type: "links",
				eyebrow: "Davomi",
				title: "Yaqinroqdan tanishing",
				items: [
					{ eyebrow: "Mahsulot", title: "AgotaSoft ERP", text: "V1 qamrovi, agentlar, ekranlar va yo'l xaritasi.", url: "/erp", link_label: "ERP sahifasi" },
					{ eyebrow: "Ishonch", title: "Xavfsizlik va KVKK", text: "Ma'lumotlar qanday himoyalanadi va nimani hali qilmaganmiz.", url: "/guvenlik", link_label: "Xavfsizlik sahifasi" },
					{ eyebrow: "Ishlar", title: "Loyihalar", text: "Biz ishlab chiqqan buyurtma asosidagi dasturiy loyihalar.", url: "/portfolio", link_label: "Loyihalar" },
				],
			},
			{ type: "cta", title: "Savolingiz bormi?", text: "Mahsulot, erta kirish yoki maxsus loyiha bo'yicha yozing; asoschilar javob beradi.", button: "Biz bilan bog'laning", url: "/contact-us" },
		],
	},

	service_ai: {
		blocks: [
			{
				type: "hero",
				badge: "ERP yadrosi + modullar + tayyor mahsulotlar",
				title: "Yagona yadro, ehtiyojga qarab kengayadigan mahsulotlar",
				subtitle: "AgotaSoft ERP — yadro; modullar uning ustiga quriladi. Bundan tashqari, bugun foydalanish mumkin bo'lgan tayyor mahsulotlarimiz va buyurtma asosida dasturiy ta'minot xizmatimiz bor.",
				cta_primary: "Ehtiyojingizni yozing",
				cta_primary_url: "/contact-us",
				cta_secondary: "To'liq katalog",
				cta_secondary_url: "/solutions",
			},
			{
				type: "links",
				eyebrow: "To'rt yo'nalish",
				title: "Nimalarni taklif qilamiz",
				items: [
					{ eyebrow: "Yadro", tag: "Pilot", title: "AgotaSoft ERP", text: "Sotuv, ombor, xarid, bank va buxgalteriya bitta tizimda; takrorlanadigan ishlarni agentlar tayyorlaydi.", url: "/erp", link_label: "ERP bilan tanishing" },
					{ eyebrow: "Modullar", tag: "Tez orada", title: "ERP modullari", text: "Bank, to'lovlarni undirish, tijorat taklifi, ombor, ish haqi va boshqalar: o'sha ma'lumotlar bilan ishlaydigan qo'shimcha modullar.", url: "/solutions", link_label: "Katalogda ko'rish" },
					{ eyebrow: "Tayyor mahsulotlar", tag: "Ishga tushirilgan", done: true, title: "Bugun foydalanish mumkin bo'lganlar", text: "Ön Muhasebe, Kârlılık.NET, QR Menü va boshqalar; narxi ochiq, demo yoki sinov muddati bilan.", url: "/pricing", link_label: "Narxlarni ko'rish" },
					{ eyebrow: "Xizmat", tag: "Ishga tushirilgan", done: true, title: "Buyurtma asosida dasturiy ta'minot va korporativ sayt", text: "Kompaniyangiz uchun maxsus dastur yoki boshqaruv paneli bor korporativ sayt.", url: "/kurumsal-website", link_label: "Korporativ sayt" },
				],
			},
			{
				type: "links",
				eyebrow: "Ishga tushirilgan",
				title: "Bugun foydalanish mumkin bo'lgan mahsulotlar",
				soft: true,
				items: [
					{ tag: "Ishga tushirilgan", done: true, title: "AgotaSoft Ön Muhasebe", text: "Ko'p valyutali hisob, shtrix-kod bilan sotuv; iOS ilovasi va veb-panel.", url: "/pre-accounting", link_label: "Mahsulot bilan tanishing" },
					{ tag: "Ishga tushirilgan", done: true, title: "Kârlılık.NET", text: "Marketpleys sotuvchilari uchun komissiya, yetkazib berish va reklama xarajatlari chegirilgan sof foyda.", url: "/karlilik", link_label: "Mahsulot bilan tanishing" },
					{ tag: "Ishga tushirilgan", done: true, title: "AgotaSoft QR Menü", text: "QR menyu, stoldan buyurtma, oshxona ekrani va hisob.", url: "/adisyon-qr", link_label: "Mahsulot bilan tanishing" },
					{ tag: "Ishga tushirilgan", done: true, title: "Cepte Ne Var", text: "WhatsApp orqali xarajat va byudjet bo'yicha maslahatchi.", url: "https://ceptenevar.com", link_label: "ceptenevar.com" },
					{ tag: "Beta", title: "Görevim Ne", text: "Messenjer orqali vazifalarni boshqarish.", url: "https://gorevimne.com", link_label: "gorevimne.com" },
					{ tag: "Ishga tushirilgan", done: true, title: "Planlayalim", text: "Taqvim, onlayn yozilish va mijozlar daftari bitta ilovada.", url: "https://planlayalim.com", link_label: "planlayalim.com" },
				],
			},
			{
				type: "links",
				eyebrow: "Tez orada",
				title: "Tayyorlanayotganlar",
				items: [
					{ tag: "Tez orada", title: "AgotaSoft CRM", text: "Mijozlar, imkoniyatlar va sotuv voronkasi; ERPdagi kontragent kartochkasi bilan bir xil ma'lumotlarda.", url: "/crm", link_label: "Rejani ko'rish" },
					{ tag: "Tez orada", title: "AgotaSoft LMS", text: "Korporativ ta'lim, test va rivojlanishni kuzatish.", url: "/lms", link_label: "Rejani ko'rish" },
					{ tag: "Tez orada", title: "Mobil Barkod", text: "Telefon bilan inventarizatsiya; farq ERPda tasdiqlashga tushadi.", url: "/mobil-barkod", link_label: "Rejani ko'rish" },
				],
			},
			{
				type: "steps",
				eyebrow: "Boshlash",
				title: "Qanday boshlaymiz",
				items: [
					{ title: "Yozing", text: "Ehtiyojingizni va foydalanayotgan dasturingizni aloqa shakli orqali yuboring." },
					{ title: "Suhbatlashamiz", text: "Asoschilar bilan qisqa suhbatda qaysi mahsulot mos kelishini birgalikda aniqlaymiz." },
					{ title: "Boshlaymiz", text: "Ishga tushirilgan mahsulotlarning ko'pchiligida demo yoki sinov muddati bor; ERP uchun sizni pilot navbatiga qo'shamiz." },
				],
			},
			{ type: "cta", title: "Qaysi biri sizga mos kelishini bilmayapsizmi?", text: "Qisqacha aytib bering, to'g'ri mahsulotni birgalikda tanlaymiz. Hozir to'lov olmayapmiz.", button: "Biz bilan bog'laning", url: "/contact-us" },
		],
	},

	crm_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Tez orada · sana hali aniq emas",
				title: "Mijozga oid hamma narsa ERPdagi kontragent kartochkasi yonida",
				subtitle: "AgotaSoft CRM mijozlar, imkoniyatlar va sotuv voronkasini ERP bilan bir xil ma'lumotlarda saqlash uchun loyihalanmoqda. Hozircha ishga tushirilmagan; birinchi foydalanuvchilar uchun kutish ro'yxati ochiq.",
				cta_primary: "Kutish ro'yxatiga yoziling",
				cta_primary_url: contact("crm"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Rejalashtirilgan qamrov",
				title: "Birinchi versiya uchun rejalarimiz",
				numbered: true,
				items: [
					{ status: "Rejalashtirilmoqda", title: "Mijoz va kontakt kartochkalari", text: "ERPdagi kontragent kartochkasi bilan umumiy yozuv; bitta mijoz ikki marta ochilmaydi." },
					{ status: "Rejalashtirilmoqda", title: "Imkoniyatlar va sotuv voronkasi", text: "Takliflarni bosqichlar bo'yicha kuzatish, kutilayotgan summa va sana." },
					{ status: "Rejalashtirilmoqda", title: "Taklifdan buyurtmaga", text: "Tasdiqlangan taklif ERPda buyurtmaga aylanadi; ma'lumotlar nusxalanmaydi." },
					{ status: "Rejalashtirilmoqda", title: "Faoliyat va vazifalar", text: "Qo'ng'iroqlar, uchrashuvlar va eslatmalar mijoz kartochkasida." },
					{ status: "Rejalashtirilmoqda", title: "Qoldiqni ko'rish", text: "Savdo xodimi mijozning ochiq qoldig'ini va to'lov muddatini ko'radi." },
					{ status: "Rejalashtirilmoqda", title: "Sotuv hisobotlari", text: "Voronka qiymati, yutish ulushi va savdo xodimlari bo'yicha xulosa." },
				],
				note: "Qamrov pilot foydalanuvchilar bilan birgalikda aniqlanadi. Bu yerda yozilganlar va'da emas, reja.",
			},
			{
				type: "split",
				eyebrow: "Nega ERP bilan birga",
				title: "Alohida CRMda yo'qoladigan uch narsa",
				text: "Alohida CRMda mijoz ikki marta ochiladi, qoldiq ko'rinmaydi, taklif buyurtmaga aylanganda ma'lumotlar nusxalanadi. AgotaSoft CRM ERPdagi kontragent, taklif va to'lov ma'lumotlaridan bevosita foydalanadigan qilib loyihalanmoqda.",
				bullets: ["Bitta mijoz yozuvi", "Savdo xodimi ochiq qoldiqni ko'radi", "Tasdiqlangan taklif ERPda buyurtmaga aylanadi"],
				aside_title: "Holat",
				aside: soonAside([{ label: "Bog'liq mahsulot", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Ko'p so'raladigan savollar",
				items: [
					{ q: "Qachon ishga tushadi?", a: "Sana bermaymiz. Avval AgotaSoft ERP V1 (2027-yil mart) chiqadi. Kutish ro'yxatidagilarga birinchi bo'lib xabar beramiz." },
					{ q: "CRMdan ERPsiz foydalana olamanmi?", a: "Hali qaror qilmadik. Dizayn ERP bilan umumiy ma'lumotlarga asoslangan; alohida foydalanishni pilot fikr-mulohazalariga qarab ko'rib chiqamiz." },
					{ q: "Hozirgi mijozlar ro'yxatimni ko'chira olamanmi?", a: "Excel yoki CSV orqali mijoz va kontaktlarni import qilish rejalashtirilmoqda. Tafsilotlar ishga tushirishga yaqin aniqlanadi." },
				],
			},
			{ type: "cta", title: "Birinchi foydalanuvchilardan biri bo'ling", text: "Kutish ro'yxatiga yoziling; reja aniqlashgani sari sizga xabar beramiz.", button: "Kutish ro'yxatiga yoziling", url: contact("crm") },
		],
	},

	lms_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Tez orada · sana hali aniq emas",
				title: "Korporativ ta'limni bitta joydan rejalashtiring va o'lchang",
				subtitle: "AgotaSoft LMS darslar, testlar va rivojlanishni kuzatishni bir joyda taqdim etish uchun loyihalanmoqda. Hozircha ishga tushirilmagan; kutish ro'yxati ochiq.",
				cta_primary: "Kutish ro'yxatiga yoziling",
				cta_primary_url: contact("lms"),
				cta_secondary: "Boshqa mahsulotlar",
				cta_secondary_url: "/service",
			},
			{
				type: "features",
				eyebrow: "Rejalashtirilgan qamrov",
				title: "Birinchi versiya uchun rejalarimiz",
				numbered: true,
				items: [
					{ status: "Rejalashtirilmoqda", title: "Darslar va kontent", text: "Video, hujjat va darslar ketma-ketligi; kontent tartibini o'zingiz belgilaysiz." },
					{ status: "Rejalashtirilmoqda", title: "Onlayn test", text: "Savollar bazasi, vaqt chegarasi va avtomatik baholash." },
					{ status: "Rejalashtirilmoqda", title: "Ta'lim rejasi", text: "Rol yoki bo'limga qarab majburiy ta'limni biriktirish." },
					{ status: "Rejalashtirilmoqda", title: "O'zlashtirish hisobotlari", text: "Kim qaysi ta'limni tugatdi, kimda nima qoldi." },
					{ status: "Rejalashtirilmoqda", title: "Sertifikat", text: "Ta'limni tugatganlarga avtomatik hujjat." },
					{ status: "Rejalashtirilmoqda", title: "Telefondan foydalanish", text: "Alohida ilovasiz telefondagi brauzerda ishlaydi." },
				],
				note: "Qamrov pilot foydalanuvchilar bilan birgalikda aniqlanadi. Bu yerda yozilganlar va'da emas, reja.",
			},
			{
				type: "split",
				eyebrow: "Kimlar uchun",
				title: "Ta'limni Excel va elektron pochta orqali kuzatayotgan jamoalar uchun",
				text: "Majburiy ta'lim, yangi xodimlarni moslashtirish va ichki testlarni tarqoq fayllar bilan olib borayotgan bizneslar uchun yagona joy tayyorlayapmiz.",
				bullets: ["Kadrlar bo'limi va ta'lim mas'ullari", "Filiallarda yoki joylarda ishlaydigan jamoalar", "Yangi xodimlarni moslashtirish"],
				aside_title: "Holat",
				aside: soonAside(),
				soft: true,
			},
			{
				type: "faq",
				title: "Ko'p so'raladigan savollar",
				items: [
					{ q: "Qachon ishga tushadi?", a: "Sana bermaymiz. Kutish ro'yxatidagilarga birinchi bo'lib xabar beramiz." },
					{ q: "AgotaSoft ERP bilan bog'lanadimi?", a: "Xodimlar ro'yxatini ERPdan olishni ko'rib chiqyapmiz; LMSdan alohida ham foydalanish mumkin bo'lishini istaymiz." },
					{ q: "Hozirgi ta'lim materiallarimni yuklay olamanmi?", a: "Video va hujjat yuklash rejalashtirilmoqda. SCORM qo'llab-quvvatlanishi hali hal qilinmagan." },
				],
			},
			{ type: "cta", title: "Birinchi foydalanuvchilardan biri bo'ling", text: "Kutish ro'yxatiga yoziling; reja aniqlashgani sari sizga xabar beramiz.", button: "Kutish ro'yxatiga yoziling", url: contact("lms") },
		],
	},

	barkod_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Tez orada · ERP moduli",
				title: "Telefon bilan inventarizatsiya, ERPdagi tovar qoldig'i bilan bir xil ma'lumotlarda",
				subtitle: "Mobil Barkod omborda va do'konda inventarizatsiya, kirim-chiqim va ko'chirishni telefon kamerasi bilan bajarish uchun loyihalanmoqda. U AgotaSoft ERPning tovar qoldig'i ma'lumotlari bilan ishlaydi.",
				cta_primary: "Kutish ro'yxatiga yoziling",
				cta_primary_url: contact("mobil-barkod"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Rejalashtirilgan qamrov",
				title: "Birinchi versiya uchun rejalarimiz",
				numbered: true,
				items: [
					{ status: "Rejalashtirilmoqda", title: "Kamera bilan o'qish", text: "Alohida skanersiz telefon kamerasi bilan shtrix-kod va QR kodni o'qish." },
					{ status: "Rejalashtirilmoqda", title: "Inventarizatsiya", text: "Inventarizatsiya varaqasi, javonlar bo'yicha sanash va farqlar ro'yxati." },
					{ status: "Rejalashtirilmoqda", title: "Kirim, chiqim, ko'chirish", text: "Tovar qabuli, jo'natish va omborlararo ko'chirish." },
					{ status: "Rejalashtirilmoqda", title: "Mahsulot haqida ma'lumot", text: "Skanerlangan mahsulotning qoldig'i, narxi va javondagi joyi." },
				],
				note: "Qamrov pilot foydalanuvchilar bilan birgalikda aniqlanadi. Bu yerda yozilganlar va'da emas, reja.",
			},
			{
				type: "split",
				eyebrow: "Tasdiqlash tamoyili",
				title: "Inventarizatsiya farqi tovar qoldig'ini o'z-o'zidan o'zgartirmaydi",
				text: "Inventarizatsiya natijasi tuzatish taklifi sifatida ERPdagi tasdiqlash navbatiga tushadi. Vakolatli shaxs farqni ko'rib tasdiqlagach, tovar yozuvi yaratiladi; har bir amal kim tasdiqlagani bilan birga yoziladi.",
				bullets: ["Farqlar ro'yxati avval ko'rib chiqiladi", "Tasdiqlangach, tuzatish hujjati yaratiladi", "Kerak bo'lsa, teskari yozuv bilan bekor qilinadi"],
				aside_title: "Holat",
				aside: soonAside([{ label: "Bog'liq mahsulot", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Ko'p so'raladigan savollar",
				items: [
					{ q: "Alohida shtrix-kod skaneri kerak bo'ladimi?", a: "Reja — telefon kamerasi bilan o'qish. Bluetooth skanerlarni qo'llab-quvvatlashni keyinroq ko'rib chiqamiz." },
					{ q: "Qachon ishga tushadi?", a: "Sana bermaymiz; AgotaSoft ERP V1 dan keyin chiqadi." },
				],
			},
			{ type: "cta", title: "Inventarizatsiyani hali ham qog'ozda qilyapsizmi?", text: "Kutish ro'yxatiga yoziling; birinchi sinovlar uchun siz bilan bog'lanamiz.", button: "Kutish ro'yxatiga yoziling", url: contact("mobil-barkod") },
		],
	},

	web_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Ishga tushirilgan · xizmat",
				title: "Boshqaruv paneli bor, tez va qidiruvda topiladigan korporativ sayt",
				subtitle: "Kompaniyangiz uchun maxsus loyihalangan, kontentini o'zingiz yangilay oladigan veb-sayt yaratamiz. Ushbu sayt ham xuddi shu tuzilmada ishlaydi.",
				cta_primary: "Taklif so'rang",
				cta_primary_url: contact("kurumsal-website"),
				cta_secondary: "Namuna loyiha",
				cta_secondary_url: "/portfolio/simad-brode",
			},
			{
				type: "features",
				eyebrow: "Nimalar kiradi",
				title: "Korporativ saytda bo'lishi kerak bo'lganlar",
				items: [
					{ icon: "fas fa-pen-ruler", title: "Maxsus dizayn", text: "Tayyor shablon emas; brendingiz va kontentingizga qarab loyihalanadi." },
					{ icon: "fas fa-sliders", title: "Boshqaruv paneli", text: "Sahifalar, mahsulotlar, jamoa va savol-javob kontentini dasturlashni bilmasdan yangilaysiz." },
					{ icon: "fas fa-language", title: "Ko'p tilli tuzilma", text: "Har bir til o'z manzilida; agotasoft.com besh tilda ishlaydi." },
					{ icon: "fas fa-magnifying-glass", title: "Qidiruv tizimlari uchun asoslar", text: "Sayt xaritasi, til teglari, tuzilgan ma'lumotlar va tez sahifalar." },
					{ icon: "fas fa-envelope-open-text", title: "Aloqa shakli", text: "Elektron pochta orqali bildirishnoma va suiiste'molga qarshi cheklov bilan." },
					{ icon: "fas fa-server", title: "Ishga tushirishda yordam", text: "Domen, hosting va Cloudflare sozlamalarida yordam." },
				],
			},
			{
				type: "steps",
				eyebrow: "Jarayon",
				title: "Uch qadamda ishga tushirish",
				soft: true,
				items: [
					{ title: "O'rganish", text: "Maqsadingiz, sahifalar va kontentni birgalikda aniqlaymiz." },
					{ title: "Dizayn", text: "Bosh sahifa va ichki sahifalar dizaynini tasdiqlashingizga taqdim etamiz." },
					{ title: "Ishlab chiqish va ishga tushirish", text: "Saytni quramiz, kontentni joylashtiramiz va ishga tushiramiz; paneldan foydalanishni ko'rsatamiz." },
				],
			},
			{
				type: "split",
				eyebrow: "Namuna",
				title: "agotasoft.com qanday qurilgan",
				text: "Sahifalar oldindan generatsiya qilinib, statik holda joylashtiriladi; kontent PHP va MySQL asosida ishlaydigan boshqaruv panelidan olinadi.",
				bullets: ["Statik sahifalar: tez ochiladi, hujum yuzasi kichik", "Kontent paneldan, nashr bir bosishda", "Besh til, har bir til o'z manzilida"],
				link: "/portfolio/simad-brode",
				link_label: "Şimad Brode loyihasini ko'ring",
			},
			{
				type: "faq",
				title: "Ko'p so'raladigan savollar",
				items: [
					{ q: "Narxi qancha?", a: "Qamrovga qarab farq qiladi. Ehtiyojingizni yozing, taklif tayyorlaymiz. Hozir onlayn to'lov olmayapmiz." },
					{ q: "Qancha vaqt oladi?", a: "Sahifalar soniga va kontent tayyor yoki tayyor emasligiga bog'liq. Taklif bilan birga muddatlarni ham beramiz." },
					{ q: "Keyinchalik saytni o'zim yangilay olamanmi?", a: "Ha. Matn, rasm, jamoa, savol-javob kabi kontentni boshqaruv panelidan o'zgartira olasiz." },
				],
			},
			{ type: "cta", title: "Saytingizni yangilamoqchimisiz?", text: "Hozirgi saytingiz va maqsadingizni yozing, taklif tayyorlaymiz.", button: "Taklif so'rang", url: contact("kurumsal-website") },
		],
	},
};

// Replaces the CMS FAQ collection (published from the DB in TR; static JSON in the other languages).
export const faq = [
	{ column: "1", question: "AgotaSoft ERPdan bugun foydalana olamanmi?", answer: "Hozircha yo'q. AgotaSoft ERP pilot bosqichida; V1 2027-yil martida chiqadi. Erta kirish uchun aloqa shakli orqali yozing." },
	{ column: "1", question: "\"AI-native ERP\" nimani anglatadi?", answer: "Bank moslashtirish, kiruvchi e-hujjatlar, to'lov eslatmalari va oy oxiri kabi takrorlanadigan ishlarni agentlar tayyorlaydi; siz tasdiqlaysiz. Tasdiqsiz birorta qator ham yozilmaydi." },
	{ column: "1", question: "Ma'lumotlarim qanday himoyalanadi?", answer: "Har bir kompaniyaning ma'lumotlari alohida saqlanadi, kirish rol ruxsatlari bilan cheklanadi. Tafsilotlar va nimani hali qilmaganimiz Xavfsizlik va KVKK sahifasida." },
	{ column: "1", question: "Qaysi mahsulotlaringiz bugun ishga tushirilgan?", answer: "Ön Muhasebe, Kârlılık.NET, QR Menü, Cepte Ne Var, Görevim Ne (beta) va Planlayalim. CRM, LMS va Mobil Barkod tez orada." },
	{ column: "1", question: "Hozirgi dasturimdan o'ta olamanmi?", answer: "AgotaSoft ERPda boshlang'ich qoldiqlar va ochiq pozitsiyalarni ko'chirish V1 maqsadlari qatoriga kiradi. Qaysi dasturdan foydalanayotganingizni shaklda ko'rsating." },
	{ column: "2", question: "To'lov olasizmi?", answer: "Yo'q, hozir to'lov olmayapmiz. Narxi ochiq mahsulotlarda narxni ko'rishingiz mumkin; sotib olish o'rniga biz bilan bog'laning." },
	{ column: "2", question: "Bepul demo yoki sinov muddati bormi?", answer: "Ishga tushirilgan mahsulotlarimizning ko'pchiligida bepul demo yoki sinov muddati bor; muddat mahsulotga qarab farq qiladi. AgotaSoft ERP pilot bosqichida: erta kirish uchun biz bilan bog'laning." },
	{ column: "2", question: "E-Fatura va GİB integratsiyasi bormi?", answer: "Ön Muhasebeda har bir hisob-fakturaga hujjat turi (e-Fatura — elektron hisob-faktura, e-Arşiv yoki qog'oz) belgilanadi; hujjatlarni GİBga (Turkiya soliq ma'muriyati) to'g'ridan-to'g'ri yuboradigan integrator ulanishi yo'q. AgotaSoft ERP V1 da hujjatlar GİB portaliga qo'lda yuklanadi va kuzatiladi; integrator ulanishi keyingi versiyada." },
	{ column: "2", question: "Telefondan foydalana olamanmi?", answer: "Ön Muhasebening iOS ilovasi va veb-paneli bor. AgotaSoft ERPda tasdiqlash uchun mobil ekran V1 dizayniga kiritilgan." },
	{ column: "2", question: "Qo'llab-quvvatlash qanday ishlaydi?", answer: "info@agotasoft.com va telefon orqali bog'lanishingiz mumkin; savollaringizga asoschilar javob beradi. Muayyan javob berish muddatini kafolatlamaymiz." },
];

export const meta = {
	about: { title: "Biz haqimizda | AgotaSoft", description: "AgotaSoft — Turkiyadagi kichik va o'rta bizneslar uchun AI-native ERP ishlab chiqayotgan ikki kishilik jamoa. Nima qilamiz, qanday ishlaymiz va bugun ishga tushirilgan mahsulotlarimiz." },
	service: { title: "Yechimlarimiz | AgotaSoft ERP, modullar va tayyor mahsulotlar", description: "AgotaSoft ERP yadrosi, tez orada chiqadigan modullar, bugun foydalanish mumkin bo'lgan tayyor mahsulotlar va buyurtma asosida dasturiy ta'minot xizmati." },
	crm: { title: "AgotaSoft CRM | Tez orada: ERP bilan bir xil ma'lumotlarda mijozlar va sotuv", description: "Mijozlar, imkoniyatlar va sotuv voronkasini ERPdagi kontragent kartochkasi bilan bir xil ma'lumotlarda saqlash uchun loyihalanayotgan AgotaSoft CRM. Tez orada; kutish ro'yxati ochiq." },
	lms: { title: "AgotaSoft LMS | Tez orada: korporativ ta'lim va testlar", description: "Darslar, testlar, ta'lim rejasi va o'zlashtirish hisobotlarini birlashtiradigan AgotaSoft LMS. Tez orada; kutish ro'yxati ochiq." },
	barkod: { title: "Mobil Barkod | Tez orada: telefon bilan inventarizatsiya", description: "Telefon kamerasi bilan inventarizatsiya, kirim-chiqim va ko'chirish. Inventarizatsiya farqi ERPda tasdiqlashga tushadi. Tez orada; kutish ro'yxati ochiq." },
	web: { title: "Korporativ sayt | Boshqaruv paneli bor, ko'p tilli korporativ sayt", description: "Maxsus dizayn, boshqaruv paneli, ko'p tilli tuzilma va qidiruv tizimlari uchun asoslar bilan korporativ veb-sayt. Taklif olish uchun yozing." },
};
