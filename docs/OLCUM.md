# Ölçüm ve reklam altyapısı

Kaynak: `Reklam_Analitik_Olcum_Rehberi.docx`. Bu depo yalnızca agotasoft.com'u kapsar; ceptenevar.com, gorevimne.com,
planlayalim.com, karlilik.net ve qrmenu.agotasoft.com kendi kodlarında aynı kurulumu ister.

## Koda girenler (agotasoft.com)

| Rehber | Karşılığı |
|---|---|
| §1 GTM | `NEXT_PUBLIC_GTM_ID` doluysa GTM yüklenir; GA4, Meta Pixel, Google Ads, Clarity GTM içinde etiket olarak eklenir. |
| §2 Olaylar | `view_item` (ürün ve fiyat sayfaları), `generate_lead` (demo formu, `event_id` ile). `sign_up`, `begin_checkout`, `purchase` bu sitede yok; ürün uygulamalarına eklenir. |
| §3 Kaynak | UTM, `gclid`, `fbclid`, `ttclid`, `msclkid`, `_fbp`, `_fbc` oturumda tutulur; onaydan sonra 90 gün saklanır ve demo formuyla `contact_messages.attribution` alanına yazılır. Admin'de mesaj sayfasında "Kaynak" olarak görünür. |
| §3 CAPI | `.env`'de `META_PIXEL_ID` + `META_CAPI_TOKEN` varsa lead, tarayıcıdaki aynı `event_id` ile Meta'ya sunucudan da gider (`admin/src/ServerEvents.php`). |
| §5 KVKK | Çerez banner'ı (5 dil), Consent Mode v2 varsayılanı "denied"; GTM yalnızca "Kabul Et"ten sonra yüklenir. Altbilgideki "Çerez tercihleri" bağlantısı kararı geri açar. |

`NEXT_PUBLIC_GTM_ID` ve `NEXT_PUBLIC_POSTHOG_KEY` boşken sitede hiçbir izleme ve banner yoktur. Canlıda ikisi de dolu (aşağıya bakın).

## Canlı kurulum (6 Aralık 2026)

| Araç | Durum |
|---|---|
| GTM | `GTM-NJPZZRWM` ("Agota Software" hesabı, kapsayıcı "agotasoft.com"), sürüm 2 yayında: GA4 Google etiketi, `generate_lead` ve `view_item` olay etiketleri, `event_id` / `lead_product` dataLayer değişkenleri. |
| GA4 | Mülk "Agota Software" (354022290), web akışı agotasoft.com, ölçüm kimliği `G-VRRX15WM7G`. Gelişmiş ölçüm SPA sayfa geçişlerini sayar. |
| PostHog | EU bulut, "AgotaSoft" org, "Default project" (234566). Ücretsiz planda tek proje olduğu için CepteNeVar ile ortak; agotasoft.com olayları `site = agotasoft.com` özelliği ve `$host` ile ayrılır. Yalnızca çerez onayından sonra yüklenir. |
| Search Console | `sc-domain:agotasoft.com` doğrulanmış; `https://agotasoft.com/sitemap.xml` gönderildi (Başarılı, 460 URL). Eski hatalı "site haritası" kayıtları (tek tek sayfa URL'leri, 2025) listede duruyor, zararsız. |
| Bing Webmaster | Search Console'dan içe aktarıldı, site haritası gönderildi. |

Kimlikler `web/.env.production` dosyasında (tarayıcıya giden herkese açık değerler, sır değil).
Kalan: ilk demo talebinden sonra GA4 > Yönetici > Etkinlikler'de `generate_lead`'i önemli etkinlik olarak işaretleyin; Meta Pixel / Google Ads etiketleri reklam başlayınca GTM'e eklenir.

## Sizin yapacaklarınız

1. GTM container açıp ID'yi `web/.env.local`'a yazın (`NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX`), yeniden derleyin.
2. GTM'de etiketler: GA4 Configuration, `generate_lead` ve `view_item` olay etiketleri, Meta Pixel (`Lead`, `event_id` = dataLayer `event_id`), Google Ads dönüşümü + Enhanced Conversions, isteğe bağlı Clarity.
   Her etiketin Consent ayarı yerleşik (Consent Mode) olarak bırakılır.
3. Canlı veritabanında `database/migrations/2026-10-lead-attribution.sql` dosyasını bir kez çalıştırın.
4. Domain doğrulaması: Search Console ve Meta (Aggregated Event Measurement).
5. alt alan adı (qrmenu.agotasoft.com): GA4'te aynı stream, GTM'de linker/çapraz alan adı ayarı.
6. KVKK aydınlatma metni ve iade/iptal koşulları sayfaları yok; reklam onayı için gerekir. Veri sorumlusu bilgisi ve hukuki metin sizden gelmeli.

## Yayından önce test (§8)

Tag Assistant ve GA4 DebugView; Meta Events Manager > Test Events (`META_CAPI_TEST_CODE` ile sunucu tarafı da görünür),
Event Match Quality; test demo talebinin olayı tarayıcıdan ve sunucudan tek kez düşürdüğünü doğrulayın.
Başlangıç bütçesi günlük 100-200 TL, tek hedefli kampanya.
