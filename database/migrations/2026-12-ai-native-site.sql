-- AgotaSoft CMS: AI-native site revision (branch feat/ai-native-site), generated 2026-12-05.
-- Run once in phpMyAdmin > agotaso1_web > SQL, AFTER uploading the new build.
-- Why: these keys are published from the database into data/site.json. Without this, the next
-- "JSON yayınla" would bring back the old texts (ERP-labelled custom projects, "Demo Talep Edin",
-- the old ERP image that was a copy of another project's UI, the "Üretimden Finansa" SEO title).
-- Only the listed keys change (JSON_SET); everything else in each record stays as it is.
-- Backups first, with names separate from earlier ones.

CREATE TABLE IF NOT EXISTS `entries_bak_20261206ai` AS SELECT * FROM `entries`;
CREATE TABLE IF NOT EXISTS `settings_bak_20261206ai` AS SELECT * FROM `settings`;

-- Custom projects: not AgotaSoft ERP (Brain agotasoft-web; Ahmet's decision: "Düzeltilmiş etiketle kalsın").
UPDATE entries SET data_json = JSON_SET(data_json, '$.category_label', 'Özel yazılım projesi · Cari, stok ve barkodlu satış', '$.overview', 'Ronex Tekstil için cari hesap takibi, stok ve barkodlu satış süreçlerini yöneten özel bir uygulama geliştirdik ve işletiyoruz. Bu proje AgotaSoft ERP değildir.', '$.services', 'Özel yazılım projesi', '$.mix_class', 'ozel') WHERE type = 'portfolio' AND slug = 'ronex-tekstil';
UPDATE entries SET data_json = JSON_SET(data_json, '$.category_label', 'Özel yazılım projesi · Kartela ve teklif talebi sitesi', '$.overview', 'Şimad Brode için ürün kartelasını sergileyen ve teklif talebi toplayan bir web sitesi geliştirdik. Bu proje AgotaSoft ERP değildir.', '$.services', 'Özel yazılım projesi', '$.mix_class', 'ozel') WHERE type = 'portfolio' AND slug = 'simad-brode';
UPDATE entries SET data_json = JSON_SET(data_json, '$.category_label', 'Özel yazılım projesi · E-ticaret dönüşümü', '$.overview', 'Özsim İplik icin fiziksel mağazadan e-ticarete açılan dijital dönüşüm sürecini yönetiyoruz: e-ticaret altyapısının kurulumu, reklam hesaplarının (Google/Meta) yönetimi ve online ödeme entegrasyonu ile mağazanın internet üzerinden satış yapabilmesi sağlandı.', '$.services', 'Özel yazılım projesi', '$.mix_class', 'eticaret') WHERE type = 'portfolio' AND slug = 'ozsim-iplik';

-- FAQ: no payments are taken; ERP is in pilot.
UPDATE entries SET data_json = JSON_SET(data_json, '$.answer', 'Yayındaki ürünlerimizin çoğunda ücretsiz demo ya da deneme var; süre ürüne göre değişir. AgotaSoft ERP pilot aşamasında: erken erişim için bizimle iletişime geçin. Şu an ödeme almıyoruz.') WHERE type = 'faq' AND slug = 'ucretsiz-demo-veya-deneme-suresi-var-mi';

-- Pages: contact form copy; ERP images (the old ones were another project's UI, Brain erp #18).
UPDATE entries SET data_json = JSON_SET(data_json, '$.form_title', 'İletişim formu', '$.form_intro', 'Formu doldurun, en kısa sürede size dönelim. Ödeme almıyoruz; fiyat ve erken erişim sorularınızı da buradan iletebilirsiniz.') WHERE type = 'page' AND slug = 'contact';
UPDATE entries SET data_json = JSON_SET(data_json, '$.hero_image', '/images/ai/genel-bakis.png', '$.showcase_image', '/images/ai/gelen-kutusu.png') WHERE type = 'page' AND slug = 'erp';

-- SEO records (CmsSeo sets document.title from these on the client).
UPDATE entries SET data_json = JSON_SET(data_json, '$.title', 'AgotaSoft ERP | Onaysız tek satır yazmayan AI-native ERP', '$.description', 'AgotaSoft ERP\'de ajanlar banka, e-belge, tahsilat ve ay sonu işini hazırlar; siz onaylarsınız. Pilot aşamasında, V1 Mart 2027.', '$.keywords', 'AI-native ERP, ajan, muhasebe, e-fatura, banka mutabakatı, ön muhasebe, KOBİ, AgotaSoft', '$.og_title', 'AgotaSoft ERP: onaysız tek satır yazmayan ERP', '$.og_description', 'Ajanlar hazırlar, siz onaylarsınız. Deftere etkisini kaydetmeden önce görürsünüz. Pilot · V1 Mart 2027.') WHERE type = 'seo' AND slug = '/';
UPDATE entries SET data_json = JSON_SET(data_json, '$.title', 'AgotaSoft ERP | AI-native ERP: ajanlar hazırlar, siz onaylarsınız', '$.description', 'Satış, stok, alış, banka ve muhasebe tek sistemde; tekrarlayan işi ajanlar hazırlar. V1 kapsamı, ekranlar ve yol haritası. Pilot · V1 Mart 2027.', '$.keywords', 'AI-native ERP, AgotaSoft ERP, muhasebe ajanı, banka mutabakatı, e-belge, ay sonu kapanış', '$.og_title', '', '$.og_description', '') WHERE type = 'seo' AND slug = '/erp';
UPDATE entries SET data_json = JSON_SET(data_json, '$.title', 'AgotaSoft İletişim | Bize ulaşın', '$.description', 'Ürünlerimiz, erken erişim ya da projeleriniz için bizimle iletişime geçin.', '$.keywords', 'AgotaSoft iletişim, demo talep, ERP demo, CRM demo', '$.og_title', '', '$.og_description', '') WHERE type = 'seo' AND slug = '/contact-us';

-- Settings: header button and footer text.
UPDATE settings SET setting_value = 'İletişime geçin' WHERE setting_key = 'header_cta';
UPDATE settings SET setting_value = JSON_SET(setting_value, '$.about', 'AgotaSoft, Türk KOBİ\'leri için AI-native ERP geliştiriyor. ERP pilot aşamasında; V1 Mart 2027\'de.', '$.about_alt', 'AgotaSoft ERP\'de ajanlar hazırlar, siz onaylarsınız. Yan ürünlerimiz aynı ERP\'nin modülleridir.') WHERE setting_key = 'footer';

-- Check: these should all return the new texts.
-- SELECT slug, JSON_EXTRACT(data_json, '$.category_label') FROM entries WHERE type = 'portfolio';
-- SELECT slug, JSON_EXTRACT(data_json, '$.title') FROM entries WHERE type = 'seo' AND slug IN ('/', '/erp', '/contact-us');
