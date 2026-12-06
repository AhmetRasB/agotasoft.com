// KVKK aydınlatma metni, iade/iptal koşulları ve güncel çerez politikası (yalnız TR; yasal sayfalar TR yayında).
// Metinler sitenin gerçekte topladığı verilere göre yazıldı (iletişim formu alanları, IP, onaylı analitik).
// Ticari unvan / MERSIS / açık adres gelince "Veri Sorumlusu" bölümü güncellenmeli; yayından önce hukukçu kontrolü önerilir.

const UPDATED = "Son güncelleme: 6 Aralık 2026";

export const kvkk = {
	title: "KVKK Aydınlatma Metni",
	hero_title: "Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni",
	intro: `Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (KVKK) 10. maddesi uyarınca, agotasoft.com'u ziyaret eden ve bizimle iletişime geçen kişileri bilgilendirmek için hazırlanmıştır. ${UPDATED}.`,
	sections: [
		{
			title: "1. Veri Sorumlusu",
			text: "Kişisel verileriniz, veri sorumlusu sıfatıyla AgotaSoft tarafından işlenir. Adres: İstanbul, Üsküdar. E-posta: info@agotasoft.com. Telefon: +90 (552) 517 57 81.",
		},
		{
			title: "2. İşlenen Kişisel Veriler",
			items: [
				"Kimlik ve iletişim: ad soyad, e-posta adresi, telefon numarası, şirket adı.",
				"Talep bilgisi: konu, çalışan sayısı aralığı ve mesajınızın içeriği.",
				"İşlem güvenliği: formu gönderdiğiniz IP adresi, gönderim zamanı ve gizlilik onayı zamanı.",
				"Pazarlama: bülten aboneliği tercihiniz (yalnız kutucuğu işaretlerseniz).",
				"Ziyaret ve kaynak bilgisi: yalnız çerez onayı verirseniz; ziyaret edilen sayfalar, tarayıcı ve cihaz bilgisi, sizi siteye getiren kampanya bilgisi (UTM parametreleri, reklam tıklama kimlikleri).",
			],
		},
		{
			title: "3. İşleme Amaçları",
			items: [
				"Demo, teklif, erken erişim ve destek taleplerinize yanıt vermek, sizinle iletişim kurmak.",
				"Talebinize uygun ürün ve fiyat bilgisini hazırlamak, sözleşme öncesi görüşmeleri yürütmek.",
				"Formun kötüye kullanılmasını önlemek ve bilgi güvenliğini sağlamak.",
				"Onay vermeniz hâlinde web sitesinin kullanımını ölçmek, içeriği ve reklam performansını iyileştirmek.",
				"Onay vermeniz hâlinde size bülten ve ürün duyurusu göndermek.",
				"Hukuki yükümlülüklerimizi yerine getirmek ve olası uyuşmazlıklarda hakkımızı korumak.",
			],
		},
		{
			title: "4. Hukuki Sebepler ve Toplama Yöntemi",
			text: "Verileriniz, web sitesindeki iletişim formu ve çerezler aracılığıyla elektronik ortamda toplanır. Talebinize yanıt verilmesi için gereken veriler KVKK m.5/2-c (sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması) ve m.5/2-f (meşru menfaat); IP adresi ve güvenlik kayıtları m.5/2-ç (hukuki yükümlülük) ve m.5/2-f; olası uyuşmazlıklar için saklanan kayıtlar m.5/2-e (bir hakkın tesisi, kullanılması veya korunması) hukuki sebeplerine dayanır.",
			text2: "Analitik çerezler, bülten gönderimi ve yurt dışına aktarım gerektiren analitik hizmetleri ise yalnız açık rızanıza (m.5/1 ve m.9) dayanır. Çerez banner'ındaki \"Reddet\" seçeneğiyle rıza vermeden siteyi kullanmaya devam edebilirsiniz; rızanızı sitenin altındaki \"Çerez tercihleri\" bağlantısından istediğiniz zaman geri alabilirsiniz.",
		},
		{
			title: "5. Verilerin Aktarıldığı Taraflar",
			items: [
				"Barındırma hizmeti: site ve veritabanı Türkiye'deki barındırma sağlayıcımızın sunucularında tutulur.",
				"Ağ ve güvenlik: site trafiği, saldırılara karşı koruma ve hız için Cloudflare, Inc. (ABD) üzerinden geçer.",
				"Analitik (yalnız onayla): Google Analytics ve Google Tag Manager (Google LLC / Google Ireland Ltd.) ile PostHog (veriler AB'deki sunucularda tutulur).",
				"E-posta: form bildirimleri ve yanıtlar için kullandığımız e-posta hizmet sağlayıcısı.",
				"Yetkili kamu kurum ve kuruluşları: yalnız kanunen zorunlu olduğunda ve talep edilen ölçüde.",
			],
			text: "Bazı hizmet sağlayıcılarımızın sunucuları yurt dışındadır. Yurt dışına aktarım, KVKK m.9'da öngörülen güvencelere (standart sözleşme veya açık rıza) dayanılarak yapılır. Verileriniz satılmaz ve açık rızanız olmadan pazarlama amacıyla üçüncü kişilerle paylaşılmaz. Şu an sitede reklam çerezi veya reklam pikseli kullanılmamaktadır; kullanılmaya başlanırsa bu metin güncellenir.",
		},
		{
			title: "6. Saklama Süreleri",
			items: [
				"İletişim formu kayıtları: talebin sonuçlanmasından itibaren 2 yıl; sözleşmeye dönüşen görüşmelerde ilgili mevzuattaki süreler boyunca.",
				"Bülten aboneliği: aboneliğinizi sonlandırana kadar.",
				"Analitik veriler: ilgili hizmetin ayarlarındaki süre boyunca (Google Analytics için en fazla 14 ay).",
				"Süresi dolan veriler silinir, yok edilir veya anonim hâle getirilir.",
			],
		},
		{
			title: "7. KVKK Madde 11 Kapsamındaki Haklarınız",
			items: [
				"Kişisel verinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,",
				"İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,",
				"Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,",
				"Eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 şartları oluştuğunda silinmesini veya yok edilmesini isteme ve bu işlemlerin aktarıldığı kişilere bildirilmesini talep etme,",
				"Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,",
				"Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme.",
			],
		},
		{
			title: "8. Başvuru",
			text: "Haklarınızla ilgili taleplerinizi, kimliğinizi doğrulamamıza yetecek bilgilerle birlikte info@agotasoft.com adresine e-posta ile veya yazılı olarak iletebilirsiniz. Başvurunuz, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. Başvurunuzun reddedilmesi, verilen cevabı yetersiz bulmanız veya süresinde cevap verilmemesi hâlinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.",
		},
	],
	slug: "kvkk",
	id: "kvkk",
};

export const refund = {
	title: "İade ve İptal Koşulları",
	hero_title: "İade ve İptal Koşulları",
	intro: `Bu sayfa, AgotaSoft ürün ve hizmetlerinin iptal ve iade koşullarını açıklar. agotasoft.com üzerinden şu an online ödeme alınmamaktadır; satışlar teklif ve sözleşme ile yapılır. Sözleşmede farklı bir hüküm varsa o hüküm uygulanır. ${UPDATED}.`,
	sections: [
		{
			title: "1. Kapsam",
			text: "Bu koşullar AgotaSoft'un bulut yazılım abonelikleri (ör. Ön Muhasebe, CRM, LMS, QR Menü, Mobil Barkod, Kârlılık.NET ve pilot/erken erişim aşamasındaki AgotaSoft ERP) ile kurumsal web sitesi ve özel yazılım projeleri için geçerlidir.",
		},
		{
			title: "2. Ücretsiz Deneme ve Pilot",
			text: "Ücretsiz deneme, demo ve pilot kullanımlar için herhangi bir ücret alınmaz; bu dönemlerde iade söz konusu değildir. Deneme veya pilot süresi sonunda ücretli kullanıma otomatik geçiş yapılmaz; ücretli kullanım yalnız ayrıca anlaşma yapıldığında başlar.",
		},
		{
			title: "3. Abonelik İptali",
			items: [
				"Aylık aboneliklerinizi, bir sonraki fatura döneminden önce info@agotasoft.com adresine yazarak iptal edebilirsiniz; iptal, içinde bulunulan dönemin sonunda geçerli olur.",
				"Yıllık aboneliklerde iptal ve kısmi iade koşulları teklif veya sözleşmede belirtilir; belirtilmemişse kullanılmayan tam aylar için ücret iadesi yapılır.",
				"İptal sonrasında verilerinizi dışa aktarabilmeniz için hesabınız 30 gün boyunca salt okunur olarak açık tutulur; bu sürenin sonunda verileriniz silinir.",
			],
		},
		{
			title: "4. Cayma Hakkı (Tüketiciler)",
			text: "Hizmetlerimiz esas olarak işletmelere yöneliktir. Tüketici sıfatıyla satın alma yaptıysanız, Mesafeli Sözleşmeler Yönetmeliği uyarınca sözleşme tarihinden itibaren 14 gün içinde gerekçe göstermeden cayma hakkınız vardır. Onayınızla ifasına başlanan hizmetler ve elektronik ortamda anında ifa edilen gayri maddi mallar için cayma hakkı, Yönetmelik'in 15. maddesindeki istisnalar çerçevesinde kullanılamayabilir; bu durum satıştan önce size ayrıca bildirilir.",
		},
		{
			title: "5. Kurumsal Web Sitesi ve Özel Yazılım Projeleri",
			text: "Proje bazlı işlerde ödeme planı, teslim aşamaları ve iptal hâlinde uygulanacak koşullar teklif ve sözleşmede belirlenir. Kural olarak, iptal tarihine kadar tamamlanan aşamaların bedeli iade edilmez; başlanmamış aşamalar için peşin ödenen tutar iade edilir.",
		},
		{
			title: "6. İade Süreci",
			text: "İade talepleri info@agotasoft.com adresine iletilir ve en geç 14 gün içinde sonuçlandırılır. Onaylanan iadeler, ödemenin yapıldığı yöntemle (havale/EFT ile yapılan ödemelerde bildirdiğiniz IBAN'a) yapılır.",
		},
		{
			title: "7. İletişim",
			text: "İptal ve iade ile ilgili sorularınız için info@agotasoft.com adresine veya +90 (552) 517 57 81 numarasına ulaşabilirsiniz.",
		},
	],
	slug: "refund",
	id: "refund",
};

export const cookies = {
	title: "Çerez Politikası",
	hero_title: "Çerez Politikası",
	intro: `agotasoft.com, sitenin çalışması için gereken zorunlu kayıtların yanında, yalnız onay vermeniz hâlinde analitik çerezler kullanır. ${UPDATED}.`,
	sections: [
		{
			title: "1. Çerez Nedir?",
			text: "Çerezler ve benzeri teknolojiler (tarayıcı yerel depolaması gibi), bir web sitesini ziyaret ettiğinizde cihazınıza kaydedilen küçük kayıtlardır. Sitenin düzgün çalışmasına, tercihlerinizin hatırlanmasına ve sitenin nasıl kullanıldığının ölçülmesine yardımcı olurlar.",
		},
		{
			title: "2. Zorunlu Kayıtlar (onay gerekmez)",
			items: [
				"Çerez tercihiniz (ag_consent): onay veya ret kararınızı hatırlamak için tarayıcınızda saklanır.",
				"Oturum çerezi: yalnız yönetim paneline giriş yapan yetkililer için kullanılır.",
				"Cloudflare güvenlik çerezleri: siteyi kötü amaçlı trafiğe karşı korumak için gerektiğinde kullanılır.",
			],
		},
		{
			title: "3. Analitik Çerezler (yalnız onayla)",
			items: [
				"Google Analytics 4, Google Tag Manager üzerinden (_ga, _ga_*): ziyaret edilen sayfaları, trafik kaynaklarını ve form gönderimlerini anonim istatistik olarak ölçer. Saklama süresi en fazla 14 aydır.",
				"PostHog (ph_* kayıtları; veriler AB'deki sunucularda tutulur): sayfa görüntülemelerini ve site içi gezinmeyi ürün analitiği için ölçer.",
				"Kampanya kaynağı (ag_attr): sizi siteye getiren kampanya bilgisi (UTM parametreleri, reklam tıklama kimlikleri) 90 gün saklanır ve demo talebinizle birlikte kaydedilir.",
			],
		},
		{
			title: "4. Reklam Çerezleri",
			text: "Şu an sitede reklam çerezi veya reklam pikseli (Meta Pixel, Google Ads vb.) kullanılmamaktadır. Kullanılmaya başlanırsa bu politika güncellenir ve bu çerezler de yalnız onayınızla çalışır.",
		},
		{
			title: "5. Tercihlerinizi Yönetme",
			text: "İlk ziyaretinizde çıkan banner'dan \"Kabul Et\" veya \"Reddet\" seçebilirsiniz. Onay vermezseniz analitik çerezler hiç yüklenmez. Kararınızı istediğiniz zaman sayfanın altındaki \"Çerez tercihleri\" bağlantısından değiştirebilirsiniz. Ayrıca tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz.",
		},
		{
			title: "6. Daha Fazla Bilgi",
			text: "Kişisel verilerinizin nasıl işlendiğine dair ayrıntılar için KVKK Aydınlatma Metni'ni inceleyebilir, sorularınızı info@agotasoft.com adresine iletebilirsiniz.",
		},
	],
	slug: "cookies",
	id: "cookies",
};
