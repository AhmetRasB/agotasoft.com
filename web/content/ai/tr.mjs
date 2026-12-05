// TR content for the AI-native pages. Merged into defaults.json and data/site.json pages.*
const contact = "/contact-us?urun=erp#demo";

const agents = {
	eyebrow: "Ajanlar",
	title: "İlk dalga ajanlar",
	subtitle: "Her ajan tek bir işi üstlenir: veriyi toplar, öneriyi hazırlar, gerekçesini yazar. Karar sizde kalır.",
	badge: "Geliştiriliyor",
	trigger_label: "Ne zaman çalışır",
	prepares_label: "Ne hazırlar",
	approval_label: "Onay",
	items: [
		{
			key: "banka",
			icon: "fas fa-building-columns",
			title: "Banka ajanı",
			text: "Banka hareketlerini fatura ve carilerle eşleştirir.",
			trigger: "Banka hareketi içe aktarıldığında",
			prepares: "Eşleştirme önerisi, masraf ve komisyon fişi taslağı",
			approval: "Siz onaylayınca kaydedilir; kurala uyan hareketler toplu onaya gelir",
		},
		{
			key: "ebelge",
			icon: "fas fa-file-invoice",
			title: "Gelen e-belge ajanı",
			text: "Gelen e-fatura ve fişleri okur, kaydı hazırlar.",
			trigger: "Gelen kutusuna e-fatura, e-arşiv ya da fiş düştüğünde",
			prepares: "Hesap kodlu yevmiye önerisi, stok kartı eşleşmesi, mükerrer uyarısı",
			approval: "Önerilen fişi görür, \"Onayla ve kaydet\" dersiniz",
		},
		{
			key: "kapanis",
			icon: "fas fa-calendar-check",
			title: "Kapanış ve müşavir ajanı",
			text: "Ay sonunu müşavire hazır hale getirir.",
			trigger: "Dönem sonu yaklaştığında ya da müşavir not bıraktığında",
			prepares: "Kapanış kontrol listesi, KDV mahsup önizlemesi, eksik evrak listesi",
			approval: "Dönemi yalnız yetkili kişi kapatır",
		},
		{
			key: "tahsilat",
			icon: "fas fa-hand-holding-dollar",
			title: "Tahsilat ajanı",
			text: "Vadesi gelen alacağı hatırlatır, ödeme sözünü takip eder.",
			trigger: "Vade günü geldiğinde ve müşteri yanıt verdiğinde",
			prepares: "Kademeli hatırlatma mesajı, ödeme sözü kaydı, plasiyere ziyaret görevi",
			approval: "Her mesaj sizin onayınızla gider",
		},
	],
	next: {
		badge: "Sonraki dalga",
		title: "Koşullu sipariş ajanı",
		text: "Stok eşiğin altına düştüğünde ve fiyat koşulunuz sağlandığında sipariş taslağını hazırlar.",
	},
	principle_title: "İlke",
	principle: "Ajanlar onaysız deftere yazmaz. Her öneri gerekçesi ve deftere etkisiyle gelir. Her işlem, kimin onayladığıyla birlikte denetim kaydına düşer; gerekirse ters kayıtla geri alınır.",
};

const tour = {
	eyebrow: "Ürün turu",
	title: "Ekranlar, V1 tasarımından",
	subtitle: "Masada klavyeyle, sahada telefonla. Aşağıdaki görüntüler V1 tasarımındandır ve örnek veri içerir.",
	caption: "Tasarım önizlemesi · örnek veri",
	tabs: [
		{ key: "gelen", label: "Gelen Kutusu", image: "/images/ai/gelen-kutusu.png", alt: "Gelen Kutusu ekranı: gelen e-fatura için önerilen yevmiye kaydı ve gerekçesi", text: "Gelen belge için önerilen fiş, gerekçesi ve benzer geçmiş kayıtlar tek ekranda." },
		{ key: "banka", label: "Banka", image: "/images/ai/banka.png", alt: "Banka ekranı: banka hareketleri ve eşleştirme önerileri", text: "Hareketler soldan, eşleştirme önerileri sağdan. Kurala uyanlar toplu onaya gelir." },
		{ key: "sor", label: "Sor", image: "/images/ai/sor.png", alt: "Sor ekranı: doğal dilde soru ve tablo yanıtı", text: "Verinize Türkçe soru sorun; yanıt, hesaplamanın kaynağıyla gelir." },
		{ key: "aysonu", label: "Ay sonu", image: "/images/ai/ay-sonu.png", alt: "Ay sonu kapanış ekranı: kontrol listesi ve durumlar", text: "Kapanış listesi neyin bittiğini, neyin beklediğini gösterir." },
		{ key: "mobil", label: "Mobil onay", image: "/images/ai/onaylar-mobil.png", alt: "Telefonda onay kuyruğu ekranı", text: "Patron onayları telefondan verir; her kartta deftere etkisi yazar.", mobile: true },
	],
};

const modules = {
	eyebrow: "Modüller",
	title: "Tek ERP, ihtiyaca göre açılan modüller",
	subtitle: "Yan ürünlerimiz ayrı programlar değil, aynı ERP'nin lisanslı modülleri. Tek veri, tek yetki, aynı ajan altyapısı.",
	core_title: "ERP çekirdeği",
	core_badge: "V1'de",
	core: [
		"Satış faturası ve klavyeyle fatura kesme",
		"Cari, tahsilat ve ödeme",
		"Ürün, stok, depo ve sayım",
		"Alış faturaları ve mal kabul",
		"Banka ve kasa eşleştirme",
		"Yevmiye, mizan ve KDV mahsup",
		"Raporlar ve Sor",
		"Müşavir dışa aktarımı",
		"Barkodlu saha ekranları",
	],
	roadmap_badge: "Yol haritası",
	groups: [
		{ name: "Satış ve saha", items: [{ name: "Plasiyer", slug: "agota-plasiyer" }, { name: "Teklif", slug: "agota-teklif" }, { name: "Sipariş", slug: "agota-siparis" }, { name: "Bayi portalı", slug: "agota-bayi" }] },
		{ name: "Stok ve lojistik", items: [{ name: "Depo", slug: "agota-depo" }, { name: "Sevk", slug: "agota-sevk" }, { name: "StokSenk", slug: "agota-stoksenk" }] },
		{ name: "Satın alma", items: [{ name: "Satınal", slug: "agota-satinal" }, { name: "Talep", slug: "agota-talep" }, { name: "Tedarikçi", slug: "agota-tedarikci" }, { name: "Maliyet", slug: "agota-maliyet" }] },
		{ name: "Finans", items: [{ name: "Banka", slug: "agota-banka" }, { name: "Tahsilat", slug: "agota-tahsilat" }, { name: "Çek ve senet", slug: "agota-cek" }] },
		{ name: "Üretim", items: [{ name: "Üretim", slug: "agota-uretim" }, { name: "Atölye", slug: "agota-atolye" }] },
		{ name: "Müşavir ve onay", items: [{ name: "Müşavir", slug: "agota-musavir" }, { name: "Onay", slug: "agota-onay" }, { name: "Bordro", slug: "agota-bordro" }] },
	],
	note: "Yol haritasındaki modüller geliştirme aşamasındadır; tarih vermiyoruz. Öncelik, pilot işletmelerin ihtiyacına göre belirlenir.",
};

const homeAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 Mart 2027",
		title: "Onaysız tek satır yazmayan ERP.",
		subtitle: "AgotaSoft ERP'de ajanlar banka, e-belge, tahsilat ve ay sonu işini hazırlar. Siz onaylarsınız; deftere etkisini kaydetmeden önce görürsünüz.",
		cta_primary: "Erken erişim için iletişime geçin",
		cta_primary_url: contact,
		cta_secondary: "Ajanları gör",
		cta_secondary_url: "#ajanlar",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP genel bakış ekranı: kasa, alacak, borç ve bekleyen işler",
		caption: "Tasarım önizlemesi · örnek veri",
		queue: {
			title: "Onay kuyruğu",
			count: "3 öneri",
			approve: "Onayla",
			items: [
				{ agent: "Banka", text: "14 tahsilat, 14 faturayla eşleşti" },
				{ agent: "e-Belge", text: "Kuzey Ambalaj · alış faturası fişi" },
				{ agent: "Tahsilat", text: "Deniz Yapı'ya 2. hatırlatma" },
			],
		},
		ledger: {
			title: "Defter etkisi",
			subtitle: "Önerilen yevmiye · onaylanınca yazılır",
			account: "Hesap",
			debit: "Borç",
			credit: "Alacak",
			lines: [
				{ code: "153.01", name: "Ticari mallar", debit: "72.000,00", credit: "" },
				{ code: "191.01", name: "İndirilecek KDV", debit: "14.400,00", credit: "" },
				{ code: "320", name: "Satıcılar · Kuzey Ambalaj", debit: "", credit: "86.400,00" },
			],
			total: "Fiş dengeli",
		},
		ask: {
			title: "Sor",
			question: "Bu ay en geç kim ödedi?",
			answer: "Deniz Yapı: ortalama 23 gün gecikme, açık bakiye ₺48.200. Kaynak: cari ekstre, 1–30 Kasım.",
		},
	},
	how: {
		eyebrow: "Nasıl çalışır",
		title: "Ajan hazırlar, siz karar verirsiniz",
		steps: [
			{ title: "Ajan hazırlar", text: "Banka hareketi, gelen fatura ya da vade günü gelince ilgili ajan işi üstlenir ve öneriyi hazırlar." },
			{ title: "Siz onaylarsınız", text: "Öneri gerekçesiyle onay kuyruğuna düşer. Düzenler, onaylar ya da reddedersiniz." },
			{ title: "Etkisi görünür", text: "Kaydetmeden önce deftere etkisini görürsünüz. Her onay denetim kaydına yazılır, gerekirse ters kayıtla geri alınır." },
		],
	},
	agents,
	tour,
	modules,
	trust: {
		cards: [
			{ eyebrow: "Müşavirler için", title: "Mükellefin ayı size hazır gelsin", text: "Kapanış listesi, ön kontrol ve dışa aktarım. Müşavir notları mükellefin ekranında görünür.", link_label: "Müşavir sayfası", link: "/musavir" },
			{ eyebrow: "Güvenlik ve KVKK", title: "Neyi yaptığımızı, neyi henüz yapmadığımızı yazıyoruz", text: "Onay ilkesi, denetim kaydı, rol izinleri ve şirketler arası veri izolasyonu.", link_label: "Güvenlik sayfası", link: "/guvenlik" },
		],
	},
	ready: {
		eyebrow: "Bugün kullanılabilir",
		title: "Yayındaki ürünlerimiz",
		subtitle: "ERP pilotu sürerken bu ürünleri hemen kullanabilirsiniz.",
		beta: "Beta",
		items: [
			{ name: "AgotaSoft Ön Muhasebe", tagline: "Fatura, cari ve barkodla satış", href: "/pre-accounting" },
			{ name: "Kârlılık.NET", tagline: "Pazaryeri satıcıları için gerçek net kâr", href: "/karlilik" },
			{ name: "QR Menü", tagline: "Masadan sipariş ve adisyon", href: "/adisyon-qr" },
			{ name: "Cepte Ne Var", tagline: "WhatsApp'tan harcama ve bütçe koçu", href: "https://ceptenevar.com", external: true },
			{ name: "Görevim Ne", tagline: "Mesajlaşma uygulamasından görev yönetimi", href: "https://gorevimne.com", external: true, beta: true },
		],
	},
	cta: {
		title: "Pilot işletmelerden biri olun.",
		text: "Sınırlı sayıda işletmeyle V1'i birlikte canlıya alıyoruz. Ödeme alınmıyor; formu doldurun, sizi arayalım.",
		button: "İletişime geçin",
		url: contact,
	},
};

const erpAi = {
	title: "AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 Mart 2027",
		title: "AI-native ERP: ajanlar hazırlar, siz onaylarsınız.",
		subtitle: "Satış, stok, alış, banka ve muhasebe tek sistemde. Tekrarlayan işi ajanlar hazırlar; deftere hiçbir şey sizin onayınız olmadan yazılmaz.",
		cta_primary: "Erken erişim için iletişime geçin",
		cta_primary_url: contact,
		cta_secondary: "V1 kapsamı",
		cta_secondary_url: "#kapsam",
		image: "/images/ai/genel-bakis.png",
		image_alt: "AgotaSoft ERP genel bakış ekranı",
		caption: "Tasarım önizlemesi · örnek veri",
	},
	scope: {
		eyebrow: "V1 kapsamı",
		title: "V1'de neler var",
		subtitle: "V1, Mart 2027'de pilot işletmelerle canlıya çıkacak çekirdek. Aşağıdaki her madde için ekran tasarımı ve sunucu tarafı geliştirmesi sürüyor.",
		items: [
			{ icon: "fas fa-file-invoice", title: "Satış ve fatura", text: "Klavyeyle hızlı fatura kesme, satış iadesi, e-Fatura durumu." },
			{ icon: "fas fa-address-book", title: "Cari ve tahsilat", text: "Cari kartı, ekstre, yaşlandırma, tahsilat ve ödeme." },
			{ icon: "fas fa-boxes-stacked", title: "Stok ve depo", text: "Ürün, varyant, depo transferi, sayım, mal kabul ve sevk." },
			{ icon: "fas fa-cart-shopping", title: "Alış", text: "Alış faturası, geç gelen faturanın doğru döneme kaydı." },
			{ icon: "fas fa-building-columns", title: "Banka ve kasa", text: "Ekstre içe aktarma, eşleştirme kuralları, komisyon fişi." },
			{ icon: "fas fa-book", title: "Muhasebe", text: "Yevmiye, mizan, KDV mahsup fişi, dönem kilidi." },
			{ icon: "fas fa-chart-simple", title: "Raporlar ve Sor", text: "Hazır raporlar ve verinize doğal dilde soru." },
			{ icon: "fas fa-mobile-screen", title: "Saha ekranları", text: "Telefonda barkodla mal kabul, sevk ve sayım." },
		],
		edoc_note: "e-Fatura: V1'de belgeler GİB portalına elle yüklenir ve ERP'de \"portala yüklendi\" olarak izlenir. Entegratör bağlantısı sonraki sürümde.",
	},
	agents,
	tour,
	modules,
	roadmap: {
		eyebrow: "Yol haritası",
		title: "Nerede olduğumuz",
		steps: [
			{ when: "Bugün", title: "Çekirdek ve ekranlar", text: "Sunucu tarafı ve V1 ekranları geliştiriliyor; ajan altyapısı tasarlandı." },
			{ when: "Pilot", title: "Pilot işletmeler", text: "Sınırlı sayıda işletmeyle gerçek veriyle deneme." },
			{ when: "Mart 2027", title: "V1", text: "Çekirdek ERP ve ilk dalga ajanlarla canlıya çıkış." },
			{ when: "Sonra", title: "Modüller", text: "Plasiyer, Depo, Sevk, Satınal ve diğer modüller, pilot ihtiyacına göre sırayla." },
		],
	},
	faq_title: "Sık sorulanlar",
	faq: [
		{ q: "ERP'yi bugün kullanabilir miyim?", a: "Henüz hayır. AgotaSoft ERP pilot aşamasında; V1 Mart 2027'de çıkacak. Erken erişim için iletişime geçebilirsiniz." },
		{ q: "Fiyatı ne kadar?", a: "Fiyat pilot sonrasında açıklanacak. Şu an ödeme almıyoruz." },
		{ q: "AI benim yerime kayıt atar mı?", a: "Hayır. Ajanlar öneri hazırlar; deftere yazmak için her zaman yetkili bir kişinin onayı gerekir." },
		{ q: "Verilerim nerede, kim görür?", a: "Her şirketin verisi diğerlerinden ayrı tutulur, erişim rol izinleriyle sınırlanır. Ayrıntılar Güvenlik sayfasında." },
		{ q: "Mevcut programımdan geçebilir miyim?", a: "Açılış bakiyeleri ve açık kalemlerin aktarımı V1 hedefleri arasında. Kullandığınız programı formda belirtin." },
	],
	cta: homeAi.cta,
};

const musavir = {
	title: "Müşavirler için AgotaSoft ERP",
	hero: {
		badge: "Pilot · V1 Mart 2027",
		title: "Mükellefin ayı size hazır gelsin.",
		subtitle: "Kapanış ajanı ay sonunu listeler, ön kontrol hataları dönem kapanmadan gösterir, eksik evrakı mükellefe hatırlatır. Siz notunuzu bırakırsınız, mükellef kendi ekranında görür.",
		cta_primary: "Müşavir pilotuna katılın",
		cta_primary_url: "/contact-us?urun=agota-musavir#demo",
		image: "/images/ai/musavir.png",
		image_alt: "Müşavir ekranı: mükellef dönem durumu, ön kontrol ve notlar",
		caption: "Tasarım önizlemesi · örnek veri",
	},
	features_eyebrow: "Neler var",
	features_title: "Dönem sonu işini parça parça değil, bütün olarak düzenleyin.",
	features: [
		{ icon: "fas fa-list-check", title: "Kapanış listesi", text: "Mutabakat, banka eşleştirme, kur değerlemesi ve KDV kontrolünün durumu tek listede.", status: "V1'de" },
		{ icon: "fas fa-magnifying-glass", title: "Ön kontrol", text: "Carisiz fiş, eksik belge eki, dengesiz kayıt gibi hatalar dönem kapanmadan listelenir.", status: "V1'de" },
		{ icon: "fas fa-comment-dots", title: "Müşavir notları", text: "Kayda ya da döneme not bırakırsınız; mükellef ekranında görür, yanıtlar.", status: "V1'de" },
		{ icon: "fas fa-file-export", title: "Dışa aktarım", text: "Yevmiye, genel biçimde dosya olarak dışa aktarılır; dengesiz fişte dosya üretilmez.", status: "V1'de" },
		{ icon: "fas fa-paper-plane", title: "Eksik evrak hatırlatma", text: "Kapanış ajanı eksik evrakı listeler, mükellefe hatırlatmayı sizin onayınızla gönderir.", status: "Geliştiriliyor" },
		{ icon: "fas fa-right-left", title: "Luca, Logo, Mikro biçimleri", text: "Hedef programınıza doğrudan aktarım. Gerçek içe aktarım örneği bekliyoruz.", status: "Yakında" },
		{ icon: "fas fa-table-cells", title: "Çoklu mükellef panosu", text: "Bütün mükelleflerin dönem durumu, ön kontrol hatası ve açık notları tek ekranda.", status: "Yol haritası" },
		{ icon: "fas fa-lock", title: "Beyan kilidi", text: "Müşavirin kilitlediği dönem, onayı ve gerekçesi olmadan açılamaz.", status: "Yol haritası" },
	],
	access: {
		title: "Müşavir verisi kime açık",
		text: "Ön kontrol sonuçları ve müşavir notlarını yalnız işletme sahibi, yönetici, muhasebeci ve müşavir rolleri görür. Satış ve satın alma kullanıcılarına kapalıdır.",
	},
	sample: {
		title: "Örnek dosyanızla bize yardım edin",
		text: "Luca, Logo ya da Mikro'ya içe aktardığınız gerçek bir dosya örneği, aktarım biçimini doğru kurmamızı sağlar. Kişisel veri içermeyen bir örnek yeterli.",
		button: "İletişime geçin",
		url: "/contact-us?urun=agota-musavir#demo",
	},
	cta: {
		title: "Müşavir pilotuna katılın.",
		text: "Mükelleflerinizden biriyle V1'i birlikte deneyin. Ödeme alınmıyor.",
		button: "İletişime geçin",
		url: "/contact-us?urun=agota-musavir#demo",
	},
};

const guvenlik = {
	title: "Güvenlik ve KVKK",
	hero: {
		badge: "Güvenlik",
		title: "Güven, iddiayla değil tasarımla.",
		subtitle: "AgotaSoft ERP'de neyin nasıl korunduğunu ve henüz neyi yapmadığımızı açıkça yazıyoruz.",
	},
	principles_title: "Nasıl tasarlandı",
	principles: [
		{ icon: "fas fa-user-check", title: "Onaysız yazmaz", text: "AI önerileri deftere yetkili kişinin onayı olmadan yazılmaz. Otomatik eylem varsayılan olarak kapalıdır." },
		{ icon: "fas fa-link", title: "Değiştirilemeyen denetim kaydı", text: "Her işlem kimin yaptığı ve ne zaman yapıldığıyla kaydedilir. Kayıtlar zincirleme özetle korunur; sonradan değiştirilirse fark edilir." },
		{ icon: "fas fa-book", title: "Kesin kayıt değişmez", text: "Kesinleşmiş yevmiye düzenlenmez ve silinmez; düzeltme ters kayıtla yapılır. Kapalı dönem gerekçesiz açılmaz." },
		{ icon: "fas fa-user-shield", title: "Rol izinleri", text: "Her kullanıcı yalnız rolünün izin verdiği ekranı ve işlemi görür. Hassas izinler açıkça verilmeden tanınmaz." },
		{ icon: "fas fa-layer-group", title: "Şirketler arası izolasyon", text: "Her kuruluşun verisi ayrı şemada ve satır düzeyi güvenlikle tutulur. İzolasyon testleri her değişiklikte otomatik çalışır." },
		{ icon: "fas fa-eye-slash", title: "AI'ya giden veri", text: "Kişisel veriler modele gönderilmeden önce maskelenir. Model sağlayıcısı ve yurt dışı aktarım için hukuki değerlendirme tamamlanmadan AI özellikleri açılmaz." },
	],
	kvkk: {
		title: "KVKK",
		text: "Veri sorumlusu, işleme amaçları ve haklarınız Gizlilik Politikası'nda yer alır. ERP'ye özel aydınlatma metni pilot başlamadan yayımlanacak.",
		link_label: "Gizlilik Politikası",
		link: "/privacy-policy",
	},
	todo: {
		title: "Henüz yapmadıklarımız",
		items: [
			"Bağımsız sızma testi V1 öncesinde yapılacak.",
			"Yedekleme ve geri yükleme provası canlıya çıkıştan önce tamamlanacak.",
			"Herhangi bir güvenlik sertifikamız yok; olmayan bir sertifikayı iddia etmiyoruz.",
		],
	},
	cta: {
		title: "Sorunuz mu var?",
		text: "Güvenlik ve veri işleme sorularınızı yazın, yanıtlayalım.",
		button: "İletişime geçin",
		url: "/contact-us?urun=erp#demo",
	},
};

export default { home_ai: homeAi, erp_ai: erpAi, musavir, guvenlik };
