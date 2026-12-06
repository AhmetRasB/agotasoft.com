# STATE (2026-12-06)

## Hedef
agotasoft.com: Next.js 14 statik export (`web/`) + PHP/MySQL admin (`admin/`, `api/`), cPanel
paylaşımlı hostingde (`uranus.hostingdunyam.net`, kullanıcı `agotaso1`, DB `agotaso1_web`), Cloudflare arkasında.
ERP odaklı sade site; 5 dil (tr/en/ru/uz/tk). Brain projesi: `agotasoft-web` (brain.agotasoft.com).

## Kararlar ve nedenleri
- Yayın cPanel'den zip yükle+aç (GitHub/Azure değil). Azure workflow'u sildik: kaynak yoktu, her push hata veriyordu. GitHub Actions (`.github/workflows/build.yml`) yalnızca build/lint/link/PHP kontrolü yapar, deploy etmez.
- Admin "Yayınla" `data/site.json`'u DB'den yeniden üretir. İçerik değişince dosya + DB'yi hedefli SQL ile birlikte güncelle; kod yayınından hemen sonra Yayınla'ya basma (panoda uyarı var).
- Çözümler menüsü/katalog içeriği kodda (`web/lib/solutions/`), admin'de değil: DB'ye dokunmadan yönetilsin.
- Hazır olmayan 76 ürün "Yakında" etiketli, olmayan özellik vaat edilmez (E-Fatura/GİB iddiası bu yüzden kalktı).
- Sitede doğrulanamayan iddia yazılmaz: ekip 2 kişi, ISO sertifikası yok, destek e-posta/telefon (saat vaadi yok), kaynaksız yüzde/rakam yok.
- Dil yönlendirmesi botlarda kapalı (Lighthouse/Google /en'e atılıyordu); her dil kendi canonical'ı.
- Yasal sayfalar yalnız TR'de var: diğer dillerde footer/form/çerez banner'ı TR sayfalarına gider, TR yasal sayfaların hreflang'i yalnız TR.
- Cepte Ne Var ve Görevim Ne katalogda doğrudan ceptenevar.com / gorevimne.com'a gider; AgotaRandevu = Planlayalim (planlayalim.com).
- İkon/font/görsel küçültme derlemeye bağlı betiklerle (`web/scripts/`), CDN bağımlılığı kalktı.
- Şifre/kimlik bilgisi yazılmaz; cPanel girişini kullanıcı yapar, `cpsess…` linkini verir (oturum kapanınca yeni link gerekir; phpMyAdmin geçici DB kullanıcısı da yenilenir).
- Referanslar (portfolio) şimdilik gizli: 3 özel proje SaaS ürünü gibi durmuyor; 10-20 proje olunca geri gelir (Ahmet, 2026-12-06). Kayıtlar DB'de ve `site*.json`'da duruyor; `/portfolio` sayfaları, menü ve footer bağlantısı kalktı (`database/migrations/2026-12-hide-references.sql`). Geri getirmek için: sayfalar git geçmişinde (`web/app/**/portfolio`, `web/components/portfolio`), nav kaydını yayına al, footer bağlantısını ekle, `merge.mjs`'teki filtreyi kaldır.
- Ekip sayfası da şimdilik gizli (Ahmet, 2026-12-06): `/team` sayfaları, menü "Ekip" ve footer bağlantısı, Hakkımızda'daki "Ekibi tanıyın" düğmesi kalktı (`database/migrations/2026-12-hide-team.sql`); ekip kayıtları DB'de duruyor. Geri getirme referanslarla aynı yol (`web/app/**/team`, `web/components/team-page`, `merge.mjs` filtresi).
- Ölçüm: GTM (GA4) ve PostHog yalnız çerez onayından sonra yüklenir; kimlikler `web/.env.production` içinde (`docs/OLCUM.md`).

## Biten (hepsi canlıda)
- Mega menü + 86 ürünlük katalog + ürün sayfaları (5 dil); Ön Muhasebe, Kârlılık.NET, QR Menü sayfaları.
- onmuhasebe.agotasoft.com (statik tasarım, `~/onmuhasebe.agotasoft.com`) yayında.
- SEO/performans/erişilebilirlik turu (ana sayfa mobil 55→81, masaüstü 65→90).
- Şablon adı kalktı: klasör `sofax/` → `web/`, CSS öneki `sofax-` → `agota-`; favicon AgotaSoft "A" işareti; tk "re jim" → "režim".
- Ölçüm rehberi kodu: GTM, çerez banner'ı (5 dil, Consent Mode v2), `view_item`/`generate_lead`, UTM/click-id kaydı (`contact_messages.attribution`, `event_id`), isteğe bağlı Meta CAPI.
- Kanıtsız iddialar 5 dilde, canlı sayfalarda, `data/site*.json`'da ve DB'de temizlendi (ISO 27001, 7/24, 15+/150+/500+/50K+, yüzdeler, "2021'den beri"); Hakkımızda "2 Kişilik Ekip / 3 Referans"; ERP/CRM/LMS istatistik şeritleri kalktı. Yalnız Vizyon cümlesinde hedef ifadesi ("önde gelen … olmak") duruyor.
- Admin: `src/views/vendor` 404, girişte IP başına 15 dk'da 5 hata kilidi, 30 dk boşta zaman aşımı, POST+CSRF çıkış, install.sql'de varsayılan kullanıcı yok.
- İletişim API: IP başına 10 dk'da 5 gönderim, CORS yalnız kendi alan adı, adres başına saatte 1 otomatik yanıt, gizlilik onayı kaydı (`privacy_accepted_at`).
- Demo formu 5 dilde, ürün listesi katalogdaki 10 canlı üründen, `?urun=`/`?package=` ön seçimi.
- 404 düzeltmeleri, sitemap sonda slash (465 URL, lastmod yok), og:image her sayfada, HSTS, www→apex, kariyer sayfası gizli (noindex, menüde/sitemap'te yok), Calendly butonu kaldırıldı.
- Gizlilik metni: veri sorumlusu, KVKK 6698 atfı, hukuki dayanak, yurt dışına aktarım; rol/yedekleme vaadi çıktı.
- CI workflow ve `npm run check:links` (504 sayfada kırık link yok).
- Canlı DB `data/site.json`'dan yeniden kuruldu (`database/resync-2026-10-06.sql`): 81 içerik kaydı, blog 0, SEO 36→14, calendly boş, mesajlar (2) korundu. Yedekler: `entries_bak_20261006x`, `settings_bak_20261006x` (+ önceki `entries_bak_20261005`, `entries_bak_20261006`, `settings_bak_20261006`).
- Fiyat sayfası "Hazır Ürünler" (web/lib/i18n/readyProducts.js): Kârlılık.NET ₺499–3.499/ay, Cepte Ne Var 1.490–2.990 TL/yıl, Görevim Ne 199 TL/kullanıcı/ay, Planlayalim 399–899 TL/ay, Ön Muhasebe "Başlangıç ₺590/ay + KDV"; ERP, CRM, LMS "Yakında · bekleme listesi" (düğme demo formunu `?urun=<slug>&waitlist=1` ile açar). Fiyat önerisi raporu: `AgotaSoftBrain/docs/FIYAT-ONERISI.md`; yalnızca bu kararlar uygulandı.
- Ana sayfa "Partnerlerimiz": Claude for Startups, ElevenLabs, Cloudflare for Startups, AWS (yakında), metin etiketi (logo yok). 260 ölü şablon bileşeni ve eski build kopyası/zip'ler depodan silindi. Hepsi canlıda (10 Ekim).
- Canlı sunucuda dosya yedeği: `/home/agotaso1/backup-20261006` (`data/`, `.htaccess`, yükleme zip parçaları).

## AI-native sürüm (PR #1, main'e birleşti, canlıda; 2026-12-06)
- Konum: "AI-native, agentic ERP; yan ürünler onun modülleri". Tasarım kaynağı Google Stitch "AgotaSoft ERP Financial Dashboard" projesi (Vitrin ekranları); Stitch kodu depoda yok, ekranlar headless Chrome ile PNG'ye çevrildi (`web/public/images/ai/`), örnek veri ve kurgusal firma adları.
- Yeni tasarım 5 dilde (tr/en/ru/uz/tk): ana sayfa, /erp, /musavir, /guvenlik (`web/components/ai/`); iç sayfalar hakkımızda, çözümlerimiz, /crm, /lms, /mobil-barkod, /kurumsal-website blok sistemiyle (`web/components/ai/AiBlocks.jsx`, `pages.<slug>.blocks`). İçerik kaynağı `web/content/ai/*.mjs`; `node web/content/ai/merge.mjs .` ile `web/lib/cms/defaults*.json` ve `site*.json` kopyalarına yazılır. SSS 10 dürüst soruya indi; fiyat ve iletişim aynı stile geçti; eski `/service/<slug>` sayfaları noindex "taşındı" notu ve ürün sayfasına bağlantı. Stil `web/public/css/agota-ai.css`.
- Söz–gerçek: ERP "Pilot · V1 Mart 2027"; CRM, LMS, Mobil Barkod "Yakında"; 24 ürün "ERP modülü · Yakında"; Ronex/Şimad/Özsim "Özel yazılım projesi" (ERP değil; üzerinde "AgotaSoft ERP referansı" yazan eski proje görselleri silindi); ana sayfalardan vaka/istatistik şeritleri kalktı; Teklas kopyası panel görselleri (DashboardTR/TTR, Benefits) silindi; fiyat sayfası "yayındaki ürünler" ve "henüz satışta değil" diye iki bölüm; doğrulanmamış Ön Muhasebe paketleri (kullanıcı sayısı, telefon desteği) kalktı, tüm düğmeler iletişim (ödeme yok).
- Yayın 2026-12-06 02:29: `web/out` 6 zip olarak `/home/agotaso1/backup-20261206/` altına yüklendi, `public_html`'e açıldı (aynı klasörde eski `site*.json` yedeği). `2026-12-ai-native-site.sql` canlı DB'de çalıştı (yedek `*_bak_20261206ai`); Yayınla artık eski metni geri getirmez. Eski proje görselleri cPanel çöp kutusunda.
- Aynı gün referanslar gizlendi ve yeniden yayınlandı; `2026-12-hide-references.sql` çalıştı (yedek `*_bak_20261206ref`), sunucudaki eski `/portfolio` klasörleri çöp kutusuna taşındı. Ardından ekip sayfası da aynı yolla gizlendi (`2026-12-hide-team.sql`, yedek `*_bak_20261206team`, eski `/team` klasörleri çöp kutusunda).
- Ölçüm (yerel, gzip'li statik sunucu): ana sayfa mobil 88, /erp, /musavir, /guvenlik mobil 88, masaüstü 95; erişilebilirlik/SEO/en iyi uygulamalar 100.

## Yarım / açık
- ru/uz/tk çevirileri yapay zekâyla yapıldı, ana dili konuşan biri okumadı. Ön Muhasebe adı çevirilerde "AgotaSoft Ön Muhasebe", katalogda (uz/tk) "Buxgalteriya/Buhgalteriýa": tek ada bağlanmalı. /solutions kataloğu (86 ürün) ve canlı ürün sayfaları (Ön Muhasebe, Kârlılık, QR Menü) yeniden yazılmadı, yalnız ortak sayfa başlığı stili değişti.
- 6 Ara 2026: `sofax/` Çöp Kutusu'na taşındı, Cloudflare Purge Everything yapıldı, admin şifresi DB'de yenilendi (Ahmet panelden kendi şifresini koyacak). Eski varsayılan şifre git geçmişinden temizlendi (filter-repo, main ve feat/ai-native-site force-push); GitHub'daki `refs/pull/1/head` eski commit'i tutuyor, silmek için GitHub Support gerekir. Yedek tablolar ve `backup-20261006` klasörü işiniz bitince silinebilir.
- Yasal: `/kvkk` (KVKK aydınlatma metni) ve `/iade-ve-iptal` yayında (yalnız TR, içerik `web/content/ai/legal.tr.mjs`); çerez politikası GA4/GTM/PostHog'u adıyla sayıyor (`2026-12-legal-pages.sql` çalıştırıldı). Ticari unvan / MERSIS / açık adres gelince veri sorumlusu bölümü güncellenmeli; hukukçu kontrolü önerilir.
- Doğrulanmadı: giriş kilidinin canlıdaki çalışması, iletişim formu hız sınırı ve "Kaynak" alanının admin mesajında görünmesi (bir test talebi gönderip bakın).
- Karar bekleyenler: Brain fiyat önerisinin kalanı (Kârlılık orta paketi, ücretsiz katmanlar, yıllıkta 2 ay hediye), başvuru önerileri (Aikido, Porter, CircleCI, Auth0, Notion, Framer: ortaklık olmadan partner alanına eklenmez), 76 "Yakında" ürünün vitrini, ana sayfa konumlandırması (ERP mi, hazır ürünler mi), admin için Cloudflare Access/IP kısıtı, diğer dillerde yasal metin, veri sorumlusunun tescilli unvanı ve mesaj saklama süresi.
- Ölçüm canlı (6 Ara 2026): GTM-NJPZZRWM + GA4 G-VRRX15WM7G, PostHog EU (onaydan sonra), Search Console ve Bing site haritası gönderildi (`docs/OLCUM.md`). Meta Pixel / Google Ads etiketleri yok; KVKK aydınlatma metni ve iade/iptal sayfaları yok (reklam onayı için gerekli).
- Cloudflare Cache Rule (HTML önbelleği, /admin ve /api hariç) eklenmedi; sunucu TTFB 1-3 sn, kalan en büyük kayıp. Eklenince her yüklemeden sonra Purge Everything. CSP başlığı yok (GTM ve satır içi betikler için ayrı tasarım gerekir); Next 14.2.20 yükseltilmedi.
- CMS yalnız TR içeriği yönetiyor (diğer diller ve katalog JSON'da); panel değişikliği botlara rebuild olmadan yansımaz; admin'de görsel yükleme ve yayın öncesi `site.json` yedeği yok; 2FA ve rol kontrolü yok; Cloudflare Turnstile yok.
- Canlıda eski AgotaRandevu detay sayfası dosyaları kaldı (yeni derleme üretmiyor).
- İletişim haritası Taksim, adres Üsküdar; fiyat sayfasındaki doğrulanmamış maddeler (vergi hesabı, çoklu şirket, API) ve "Mobil uygulama" maddesi gözden geçirilmedi; subdomain'de "ERP" etiketi ve agotasoft.com linki sorusu cevaplanmadı.
- `web/agotasoft-website-final/data/` ve `.claude/`, `web/.claude/` yerel, commit dışı.

## Sıradaki ilk adım
Sonraki: Ahmet admin şifresini panelden değiştirir, şirket bilgilerini verir (KVKK metni). Sonra Cloudflare Cache Rule + canlıda Lighthouse; fiyat sayfası ve ana sayfa konumlandırması kararları.

## Denenip işe yaramayanlar
- phpMyAdmin Import düğmesi bazen göndermiyor: dosyayı seç, `fi.files[0].text()` ile `index.php?route=/import` AJAX'ına POST et. SQL'i AJAX ile `sql_query` parametresiyle de çalıştırmak mümkün (`CommonParams.get('token')`); phpMyAdmin sonuç tablolarını 25 satırla sınırlar, sorguya `LIMIT` ekle.
- Python urllib canlı siteyi 403 alır (Cloudflare); curl kullan.
- Dev sunucu açıkken `npm run build` `.next`'i bozar: durdur, `rm -rf .next`, build.
- `next/font` unicode-range değerlerini sabit yazı ister; sabit değişken derlemeyi kırar.
- `.htaccess` `<If>` bloğu yerine `_next/static/.htaccess` (postbuild yazar) kullanıldı.
- QR Menü yerel docker yığını eski sürümde, panel boş verdi; ekranlar QR oturumundan alındı.
- Claude in Chrome `file_upload` tek çağrıda 10 MB ile sınırlı: 38 MB'lık derleme 10 parça zip'e bölünüp (`/home/agotaso1/backup-20261006` altına yüklendi) cPanel API2 `Fileman::fileop op=extract` ile `public_html`'e açıldı. cPanel API'si aynı oturumdan `fetch('/cpsessXXXX/json-api/cpanel?…')` ile çağrılır.
- Claude Code "auto mode" izin denetimi toplu veritabanı silme/yazma, kalıcı dosya silme ve canlı veritabanına dosya yükleme gibi işlemleri chat onayına rağmen engelledi; dosya yükleme ancak izin modu değişince açıldı, veritabanı Import'u kullanıcı elle yaptı. Aynı işi başka araçla (computer use vb.) denemek de yasak.
- Brain'in "FAQ/Ekip içeriği statik HTML'de yok" tespiti yanlıştı: ilk HTML build'e gömülü defaults'tan üretiliyor.
