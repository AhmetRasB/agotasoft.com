// TR content for the inner pages rendered by components/ai/AiBlocks.jsx.
// Rule: only what exists is described as existing; everything else carries pilot / yakında / planlanıyor.
const contact = (slug) => `/contact-us?urun=${slug}#demo`;

const soonAside = (extra = []) => [
	{ label: "Durum", value: "Yakında" },
	{ label: "Tarih", value: "Henüz belli değil" },
	...extra,
	{ label: "Fiyat", value: "Açıklanmadı; şu an ödeme almıyoruz" },
];

export const pages = {
	about_ai: {
		blocks: [
			{
				type: "hero",
				badge: "İstanbul · iki kurucu",
				title: "Tekrarlayan işi ajanlara, kararı insana bırakan bir ERP yapıyoruz",
				subtitle: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiren iki kişilik bir ekip. Yan ürünlerimizi aynı ERP'nin modülleri olarak tasarlıyoruz; bazıları bugün yayında.",
				cta_primary: "İletişime geçin",
				cta_primary_url: "/contact-us",
				cta_secondary: "Ekibi tanıyın",
				cta_secondary_url: "/team",
			},
			{
				type: "facts",
				eyebrow: "Kısaca",
				title: "AgotaSoft hakkında bilmeniz gerekenler",
				rows: [
					{ label: "Konum", value: "İstanbul, Üsküdar" },
					{ label: "Ekip", value: "İki kişi: kurucu ve ortak kurucu" },
					{ label: "Ana ürün", value: "AgotaSoft ERP · pilot aşamasında, V1 Mart 2027" },
					{ label: "Yayındaki ürünler", value: "Ön Muhasebe, Kârlılık.NET, QR Menü, Cepte Ne Var, Görevim Ne (beta), Planlayalim" },
					{ label: "Yakında", value: "CRM, LMS, Mobil Barkod ve ERP modülleri" },
					{ label: "Referanslar", value: "Üç özel yazılım projesi (AgotaSoft ERP değil)" },
					{ label: "Ödeme", value: "Şu an ödeme almıyoruz" },
				],
			},
			{
				type: "features",
				eyebrow: "Nasıl çalışıyoruz",
				title: "Dört kural",
				soft: true,
				items: [
					{ icon: "fas fa-user-check", title: "Önce onay", text: "Ajanlar hazırlar, yetkili kişi onaylar. Onaysız tek satır kayıt yazılmaz." },
					{ icon: "fas fa-scale-balanced", title: "Var olanı yazarız", text: "Sitede yalnızca çalışanı anlatırız. Geliştirilenler pilot, yakında ya da yol haritası etiketi taşır." },
					{ icon: "fas fa-comments", title: "Doğrudan iletişim", text: "Arada satış ekibi yok; sorularınızı kurucular yanıtlar." },
					{ icon: "fas fa-cubes", title: "Tek çekirdek", text: "Dağınık uygulamalar yerine tek ERP ve onun modülleri: ortak veri, ortak yetki, tek giriş." },
				],
			},
			{
				type: "list",
				title: "Yer aldığımız startup programları",
				text: "Bu programlara katılmak, ürünlerimizin onaylandığı ya da bir ortaklık kurulduğu anlamına gelmez.",
				items: ["Claude for Startups (Anthropic)", "ElevenLabs", "Cloudflare for Startups", "AWS (yakında)"],
			},
			{
				type: "links",
				eyebrow: "Devamı",
				title: "Daha yakından bakın",
				items: [
					{ eyebrow: "Ürün", title: "AgotaSoft ERP", text: "V1 kapsamı, ajanlar, ekranlar ve yol haritası.", url: "/erp", link_label: "ERP sayfası" },
					{ eyebrow: "Güven", title: "Güvenlik ve KVKK", text: "Verinin nasıl korunduğu ve henüz yapmadıklarımız.", url: "/guvenlik", link_label: "Güvenlik sayfası" },
					{ eyebrow: "İşler", title: "Referanslar", text: "Geliştirdiğimiz özel yazılım projeleri.", url: "/portfolio", link_label: "Referanslar" },
				],
			},
			{ type: "cta", title: "Bir sorunuz mu var?", text: "Ürün, erken erişim ya da özel proje için yazın; kurucular yanıtlar.", button: "İletişime geçin", url: "/contact-us" },
		],
	},

	service_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Çekirdek ERP + modüller + hazır ürünler",
				title: "Tek çekirdek, ihtiyaca göre büyüyen ürünler",
				subtitle: "AgotaSoft ERP çekirdektir; modüller onun üzerine kurulur. Bunun yanında bugün kullanabileceğiniz hazır ürünlerimiz ve özel yazılım hizmetimiz var.",
				cta_primary: "İhtiyacınızı yazın",
				cta_primary_url: "/contact-us",
				cta_secondary: "Tüm katalog",
				cta_secondary_url: "/solutions",
			},
			{
				type: "links",
				eyebrow: "Dört başlık",
				title: "Ne sunuyoruz",
				items: [
					{ eyebrow: "Çekirdek", tag: "Pilot", title: "AgotaSoft ERP", text: "Satış, stok, alış, banka ve muhasebe tek sistemde; tekrarlayan işi ajanlar hazırlar.", url: "/erp", link_label: "ERP'yi inceleyin" },
					{ eyebrow: "Modüller", tag: "Yakında", title: "ERP modülleri", text: "Banka, tahsilat, teklif, depo, bordro ve diğerleri: aynı veriyle çalışan ek modüller.", url: "/solutions", link_label: "Katalogda görün" },
					{ eyebrow: "Hazır ürünler", tag: "Yayında", done: true, title: "Bugün kullanılabilenler", text: "Ön Muhasebe, Kârlılık.NET, QR Menü ve diğerleri; fiyatı açık, demo ya da deneme ile.", url: "/pricing", link_label: "Fiyatlara bakın" },
					{ eyebrow: "Hizmet", tag: "Yayında", done: true, title: "Özel yazılım ve kurumsal web", text: "Şirketinize özel uygulama ya da yönetim panelli kurumsal site.", url: "/kurumsal-website", link_label: "Kurumsal web" },
				],
			},
			{
				type: "links",
				eyebrow: "Yayında",
				title: "Bugün kullanabileceğiniz ürünler",
				soft: true,
				items: [
					{ tag: "Yayında", done: true, title: "AgotaSoft Ön Muhasebe", text: "Çoklu döviz, barkodla satış; iOS uygulaması ve web paneli.", url: "/pre-accounting", link_label: "Ürünü inceleyin" },
					{ tag: "Yayında", done: true, title: "Kârlılık.NET", text: "Pazaryeri satıcıları için komisyon, kargo ve reklam düşülmüş net kâr.", url: "/karlilik", link_label: "Ürünü inceleyin" },
					{ tag: "Yayında", done: true, title: "AgotaSoft QR Menü", text: "QR menü, masadan sipariş, mutfak ekranı ve adisyon.", url: "/adisyon-qr", link_label: "Ürünü inceleyin" },
					{ tag: "Yayında", done: true, title: "Cepte Ne Var", text: "WhatsApp'tan harcama ve bütçe koçu.", url: "https://ceptenevar.com", link_label: "ceptenevar.com" },
					{ tag: "Beta", title: "Görevim Ne", text: "Mesajlaşma uygulamasından görev yönetimi.", url: "https://gorevimne.com", link_label: "gorevimne.com" },
					{ tag: "Yayında", done: true, title: "Planlayalim", text: "Takvim, online randevu ve müşteri defteri tek uygulamada.", url: "https://planlayalim.com", link_label: "planlayalim.com" },
				],
			},
			{
				type: "links",
				eyebrow: "Yakında",
				title: "Hazırlananlar",
				items: [
					{ tag: "Yakında", title: "AgotaSoft CRM", text: "Müşteri, fırsat ve satış hattı; ERP'deki cari kartla aynı veride.", url: "/crm", link_label: "Planı görün" },
					{ tag: "Yakında", title: "AgotaSoft LMS", text: "Kurumsal eğitim, sınav ve gelişim takibi.", url: "/lms", link_label: "Planı görün" },
					{ tag: "Yakında", title: "Mobil Barkod", text: "Telefonla stok sayımı; fark ERP'de onaya düşer.", url: "/mobil-barkod", link_label: "Planı görün" },
				],
			},
			{
				type: "steps",
				eyebrow: "Başlangıç",
				title: "Nasıl başlarız",
				items: [
					{ title: "Yazın", text: "İhtiyacınızı ve kullandığınız programı iletişim formundan iletin." },
					{ title: "Görüşelim", text: "Kurucularla kısa bir görüşmede hangi ürünün uyduğunu birlikte belirleriz." },
					{ title: "Başlayalım", text: "Yayındaki ürünlerin çoğunda demo ya da deneme var; ERP için pilot sırasına alırız." },
				],
			},
			{ type: "cta", title: "Hangisinin size uyduğundan emin değil misiniz?", text: "Kısaca anlatın, doğru ürünü birlikte seçelim. Şu an ödeme almıyoruz.", button: "İletişime geçin", url: "/contact-us" },
		],
	},

	crm_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Yakında · tarih henüz belli değil",
				title: "Müşteriyle ilgili her şey, ERP'deki cari kartın yanında",
				subtitle: "AgotaSoft CRM; müşteri, fırsat ve satış hattını ERP ile aynı veride tutmak için tasarlanıyor. Henüz yayında değil; ilk kullanıcılar için bekleme listesi açık.",
				cta_primary: "Bekleme listesine yazılın",
				cta_primary_url: contact("crm"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Planlanan kapsam",
				title: "İlk sürüm için düşündüklerimiz",
				numbered: true,
				items: [
					{ status: "Planlanıyor", title: "Müşteri ve kişi kartları", text: "ERP'deki cari kartla ortak kayıt; aynı müşteri iki kez açılmaz." },
					{ status: "Planlanıyor", title: "Fırsat ve satış hattı", text: "Teklifleri aşamalara göre izleme, beklenen tutar ve tarih." },
					{ status: "Planlanıyor", title: "Tekliften siparişe", text: "Onaylanan teklif ERP'de siparişe dönüşür; kopya veri oluşmaz." },
					{ status: "Planlanıyor", title: "Aktivite ve görevler", text: "Arama, toplantı ve hatırlatmalar müşteri kartında." },
					{ status: "Planlanıyor", title: "Bakiye görünürlüğü", text: "Satışçı, müşterinin açık bakiyesini ve vadesini görür." },
					{ status: "Planlanıyor", title: "Satış raporları", text: "Hat değeri, kazanma oranı ve satışçı bazında özet." },
				],
				note: "Kapsam pilot kullanıcılarla birlikte netleşecek. Burada yazanlar söz değil, plan.",
			},
			{
				type: "split",
				eyebrow: "Neden ERP ile birlikte",
				title: "Ayrı CRM'de kaybolan üç şey",
				text: "Ayrı bir CRM'de müşteri iki kez açılır, bakiye görünmez, teklif siparişe dönünce veri kopyalanır. AgotaSoft CRM, ERP'deki cari, teklif ve tahsilat verisini doğrudan kullanacak şekilde tasarlanıyor.",
				bullets: ["Tek müşteri kaydı", "Satışçı açık bakiyeyi görür", "Onaylanan teklif ERP'de siparişe döner"],
				aside_title: "Durum",
				aside: soonAside([{ label: "Bağlı ürün", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Sık sorulanlar",
				items: [
					{ q: "Ne zaman yayına girecek?", a: "Tarih vermiyoruz. Önce AgotaSoft ERP V1 (Mart 2027) çıkacak. Bekleme listesindekilere ilk biz haber veririz." },
					{ q: "CRM'i ERP olmadan kullanabilecek miyim?", a: "Henüz karar vermedik. Tasarım ERP ile ortak veri üzerine; ayrı kullanımı pilot geri bildirimine göre değerlendireceğiz." },
					{ q: "Mevcut müşteri listemi taşıyabilecek miyim?", a: "Excel ya da CSV ile müşteri ve kişi aktarımı planlanıyor. Ayrıntı yayına yakın netleşecek." },
				],
			},
			{ type: "cta", title: "İlk kullanıcılardan olun", text: "Bekleme listesine yazılın; plan netleştikçe size haber verelim.", button: "Bekleme listesine yazılın", url: contact("crm") },
		],
	},

	lms_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Yakında · tarih henüz belli değil",
				title: "Kurumsal eğitimi tek yerden planlayın ve ölçün",
				subtitle: "AgotaSoft LMS; ders, sınav ve gelişim takibini bir arada sunmak için tasarlanıyor. Henüz yayında değil; bekleme listesi açık.",
				cta_primary: "Bekleme listesine yazılın",
				cta_primary_url: contact("lms"),
				cta_secondary: "Diğer ürünler",
				cta_secondary_url: "/service",
			},
			{
				type: "features",
				eyebrow: "Planlanan kapsam",
				title: "İlk sürüm için düşündüklerimiz",
				numbered: true,
				items: [
					{ status: "Planlanıyor", title: "Ders ve içerik", text: "Video, doküman ve ders akışı; içerik sırasını siz belirlersiniz." },
					{ status: "Planlanıyor", title: "Online sınav", text: "Soru bankası, süre sınırı ve otomatik puanlama." },
					{ status: "Planlanıyor", title: "Eğitim planı", text: "Role ya da departmana göre zorunlu eğitim atama." },
					{ status: "Planlanıyor", title: "İlerleme raporları", text: "Kim hangi eğitimi tamamladı, kimde eksik kaldı." },
					{ status: "Planlanıyor", title: "Sertifika", text: "Eğitimi tamamlayana otomatik belge." },
					{ status: "Planlanıyor", title: "Telefondan erişim", text: "Ayrı uygulama gerektirmeden tarayıcıdan telefonda çalışır." },
				],
				note: "Kapsam pilot kullanıcılarla birlikte netleşecek. Burada yazanlar söz değil, plan.",
			},
			{
				type: "split",
				eyebrow: "Kimin için",
				title: "Eğitimi Excel'de ve e-postada takip eden ekipler için",
				text: "Zorunlu eğitimleri, oryantasyonu ve iç sınavları dağınık dosyalarla yürüten işletmeler için tek bir yer hazırlıyoruz.",
				bullets: ["İnsan kaynakları ve eğitim sorumluları", "Şube ya da sahada çalışan ekipler", "Yeni çalışan oryantasyonu"],
				aside_title: "Durum",
				aside: soonAside(),
				soft: true,
			},
			{
				type: "faq",
				title: "Sık sorulanlar",
				items: [
					{ q: "Ne zaman yayına girecek?", a: "Tarih vermiyoruz. Bekleme listesindekilere ilk biz haber veririz." },
					{ q: "AgotaSoft ERP ile bağlantısı olacak mı?", a: "Personel listesini ERP'den almayı değerlendiriyoruz; LMS'in tek başına da kullanılabilmesini istiyoruz." },
					{ q: "Mevcut eğitim içeriklerimi yükleyebilecek miyim?", a: "Video ve doküman yükleme planlanıyor. SCORM desteği henüz kararlaştırılmadı." },
				],
			},
			{ type: "cta", title: "İlk kullanıcılardan olun", text: "Bekleme listesine yazılın; plan netleştikçe size haber verelim.", button: "Bekleme listesine yazılın", url: contact("lms") },
		],
	},

	barkod_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Yakında · ERP modülü",
				title: "Telefonla stok sayımı, ERP'deki stokla aynı veride",
				subtitle: "Mobil Barkod; depo ve mağazada sayım, giriş-çıkış ve transferi telefon kamerasıyla yapmak için tasarlanıyor. AgotaSoft ERP'nin stok verisiyle çalışacak.",
				cta_primary: "Bekleme listesine yazılın",
				cta_primary_url: contact("mobil-barkod"),
				cta_secondary: "AgotaSoft ERP",
				cta_secondary_url: "/erp",
			},
			{
				type: "features",
				eyebrow: "Planlanan kapsam",
				title: "İlk sürüm için düşündüklerimiz",
				numbered: true,
				items: [
					{ status: "Planlanıyor", title: "Kamerayla okuma", text: "Ayrı okuyucu olmadan telefon kamerasıyla barkod ve QR okuma." },
					{ status: "Planlanıyor", title: "Stok sayımı", text: "Sayım fişi, raf bazında sayım ve fark listesi." },
					{ status: "Planlanıyor", title: "Giriş, çıkış, transfer", text: "Mal kabul, sevk ve depolar arası transfer." },
					{ status: "Planlanıyor", title: "Ürün sorgulama", text: "Okutulan ürünün stoğu, fiyatı ve raf yeri." },
				],
				note: "Kapsam pilot kullanıcılarla birlikte netleşecek. Burada yazanlar söz değil, plan.",
			},
			{
				type: "split",
				eyebrow: "Onay ilkesi",
				title: "Sayım farkı stoğu kendiliğinden değiştirmez",
				text: "Sayım sonucu bir düzeltme önerisi olarak ERP'de onay kuyruğuna düşer. Yetkili kişi farkı görüp onaylayınca stok kaydı oluşur; her işlem kimin onayladığıyla kaydedilir.",
				bullets: ["Fark listesi önce incelenir", "Onaylanınca düzeltme fişi oluşur", "Gerekirse ters kayıtla geri alınır"],
				aside_title: "Durum",
				aside: soonAside([{ label: "Bağlı ürün", value: "AgotaSoft ERP (pilot)" }]),
				soft: true,
			},
			{
				type: "faq",
				title: "Sık sorulanlar",
				items: [
					{ q: "Ayrı barkod okuyucu gerekecek mi?", a: "Plan, telefon kamerasıyla okumak. Bluetooth okuyucu desteğini sonra değerlendireceğiz." },
					{ q: "Ne zaman yayına girecek?", a: "Tarih vermiyoruz; AgotaSoft ERP V1'den sonra gelecek." },
				],
			},
			{ type: "cta", title: "Sayımı hâlâ kağıtla mı yapıyorsunuz?", text: "Bekleme listesine yazılın; ilk denemeler için size ulaşalım.", button: "Bekleme listesine yazılın", url: contact("mobil-barkod") },
		],
	},

	web_ai: {
		blocks: [
			{
				type: "hero",
				badge: "Yayında · hizmet",
				title: "Yönetim panelli, hızlı ve aranabilir kurumsal site",
				subtitle: "Şirketinize özel tasarlanan, içeriğini kendiniz güncelleyebildiğiniz bir web sitesi kuruyoruz. Bu site de aynı yapıyla çalışıyor.",
				cta_primary: "Teklif isteyin",
				cta_primary_url: contact("kurumsal-website"),
				cta_secondary: "Örnek proje",
				cta_secondary_url: "/portfolio/simad-brode",
			},
			{
				type: "features",
				eyebrow: "Neler dahil",
				title: "Bir kurumsal sitede olması gerekenler",
				items: [
					{ icon: "fas fa-pen-ruler", title: "Size özel tasarım", text: "Hazır tema değil; markanıza ve içeriğinize göre tasarlanır." },
					{ icon: "fas fa-sliders", title: "Yönetim paneli", text: "Sayfa, ürün, ekip ve SSS içeriğini kod bilmeden güncellersiniz." },
					{ icon: "fas fa-language", title: "Çok dilli yapı", text: "Her dil kendi adresinde; agotasoft.com beş dilde yayında." },
					{ icon: "fas fa-magnifying-glass", title: "Arama motoru temelleri", text: "Site haritası, dil etiketleri, yapısal veri ve hızlı sayfalar." },
					{ icon: "fas fa-envelope-open-text", title: "İletişim formu", text: "E-posta bildirimi ve kötüye kullanım sınırı ile." },
					{ icon: "fas fa-server", title: "Yayın desteği", text: "Alan adı, hosting ve Cloudflare ayarlarında yardım." },
				],
			},
			{
				type: "steps",
				eyebrow: "Süreç",
				title: "Üç adımda yayın",
				soft: true,
				items: [
					{ title: "Keşif", text: "Hedefinizi, sayfaları ve içeriği birlikte çıkarırız." },
					{ title: "Tasarım", text: "Ana sayfa ve iç sayfa tasarımını onayınıza sunarız." },
					{ title: "Geliştirme ve yayın", text: "Siteyi kurar, içeriği yerleştirir, yayına alırız; panel kullanımını gösteririz." },
				],
			},
			{
				type: "split",
				eyebrow: "Örnek",
				title: "agotasoft.com nasıl kurulu",
				text: "Sayfalar önceden üretilip statik olarak yayınlanır; içerik PHP ve MySQL ile çalışan bir yönetim panelinden gelir.",
				bullets: ["Statik sayfalar: hızlı açılır, saldırı yüzeyi küçük", "İçerik panelden, yayın tek tıkla", "Beş dil, her dil kendi adresinde"],
				link: "/portfolio/simad-brode",
				link_label: "Şimad Brode projesine bakın",
			},
			{
				type: "faq",
				title: "Sık sorulanlar",
				items: [
					{ q: "Fiyatı ne kadar?", a: "Kapsama göre değişir. İhtiyacınızı yazın, teklif hazırlayalım. Şu an online ödeme almıyoruz." },
					{ q: "Ne kadar sürer?", a: "Sayfa sayısına ve içeriğin hazır olup olmamasına bağlı. Teklifle birlikte takvim veririz." },
					{ q: "Siteyi sonra kendim güncelleyebilir miyim?", a: "Evet. Metin, görsel, ekip, SSS gibi içerikleri yönetim panelinden değiştirebilirsiniz." },
				],
			},
			{ type: "cta", title: "Sitenizi yenilemek mi istiyorsunuz?", text: "Mevcut sitenizi ve hedefinizi yazın, teklif hazırlayalım.", button: "Teklif isteyin", url: contact("kurumsal-website") },
		],
	},
};

// Replaces the CMS FAQ collection (published from the DB in TR; static JSON in the other languages).
export const faq = [
	{ column: "1", question: "AgotaSoft ERP'yi bugün kullanabilir miyim?", answer: "Henüz hayır. AgotaSoft ERP pilot aşamasında; V1 Mart 2027'de çıkacak. Erken erişim için iletişim formundan yazın." },
	{ column: "1", question: "\"AI-native ERP\" ne demek?", answer: "Banka eşleştirme, gelen e-belge, tahsilat hatırlatma ve ay sonu gibi tekrarlayan işleri ajanlar hazırlar; siz onaylarsınız. Onaysız tek satır kayıt yazılmaz." },
	{ column: "1", question: "Verilerim nasıl korunuyor?", answer: "Her şirketin verisi ayrı tutulur, erişim rol izinleriyle sınırlanır. Ayrıntılar ve henüz yapmadıklarımız Güvenlik ve KVKK sayfasında." },
	{ column: "1", question: "Hangi ürünleriniz bugün yayında?", answer: "Ön Muhasebe, Kârlılık.NET, QR Menü, Cepte Ne Var, Görevim Ne (beta) ve Planlayalim. CRM, LMS ve Mobil Barkod yakında." },
	{ column: "1", question: "Mevcut programımdan geçebilir miyim?", answer: "AgotaSoft ERP'de açılış bakiyeleri ve açık kalemlerin aktarımı V1 hedefleri arasında. Kullandığınız programı formda belirtin." },
	{ column: "2", question: "Ödeme alıyor musunuz?", answer: "Hayır, şu an ödeme almıyoruz. Fiyatı açık ürünlerde fiyatı görebilirsiniz; satın almak yerine bizimle iletişime geçin." },
	{ column: "2", question: "Ücretsiz demo veya deneme süresi var mı?", answer: "Yayındaki ürünlerimizin çoğunda ücretsiz demo ya da deneme var; süre ürüne göre değişir. AgotaSoft ERP pilot aşamasında: erken erişim için bizimle iletişime geçin." },
	{ column: "2", question: "E-Fatura ve GİB entegrasyonu var mı?", answer: "Ön Muhasebe'de her faturaya belge türü (e-Fatura, e-Arşiv ya da kağıt) atanır; GİB'e doğrudan gönderen entegratör bağlantısı yok. AgotaSoft ERP V1'de belgeler GİB portalına elle yüklenir ve izlenir; entegratör bağlantısı sonraki sürümde." },
	{ column: "2", question: "Telefondan kullanabilir miyim?", answer: "Ön Muhasebe'nin iOS uygulaması ve web paneli var. AgotaSoft ERP'de onaylar için mobil ekran V1 tasarımında yer alıyor." },
	{ column: "2", question: "Destek nasıl işliyor?", answer: "info@agotasoft.com ve telefonla ulaşabilirsiniz; sorularınızı kurucular yanıtlar. Belirli bir yanıt süresi taahhüt etmiyoruz." },
];

export const meta = {
	about: { title: "Hakkımızda | AgotaSoft", description: "AgotaSoft, Türk KOBİ'leri için AI-native ERP geliştiren iki kişilik bir ekip. Ne yaptığımız, nasıl çalıştığımız ve bugün yayında olan ürünlerimiz." },
	service: { title: "Çözümlerimiz | AgotaSoft ERP, modüller ve hazır ürünler", description: "AgotaSoft ERP çekirdeği, yakında gelecek modüller, bugün kullanılabilen hazır ürünler ve özel yazılım hizmeti." },
	crm: { title: "AgotaSoft CRM | Yakında: ERP ile aynı veride müşteri ve satış", description: "Müşteri, fırsat ve satış hattını ERP'deki cari kartla aynı veride tutmak için tasarlanan AgotaSoft CRM. Yakında; bekleme listesi açık." },
	lms: { title: "AgotaSoft LMS | Yakında: kurumsal eğitim ve sınav", description: "Ders, sınav, eğitim planı ve ilerleme raporlarını bir araya getirecek AgotaSoft LMS. Yakında; bekleme listesi açık." },
	barkod: { title: "Mobil Barkod | Yakında: telefonla stok sayımı", description: "Telefon kamerasıyla stok sayımı, giriş-çıkış ve transfer. Sayım farkı ERP'de onaya düşer. Yakında; bekleme listesi açık." },
	web: { title: "Kurumsal Website | Yönetim panelli, çok dilli kurumsal site", description: "Size özel tasarım, yönetim paneli, çok dilli yapı ve arama motoru temelleriyle kurumsal web sitesi. Teklif için yazın." },
};
