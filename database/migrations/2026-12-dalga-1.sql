-- AgotaSoft CMS: Dalga 1 copy (one name for the application: "pilot"; no waiting list), 2026-12-06.
-- Keeps the DB-backed TR texts in step with web/content/ai so "JSON yayınla" does not bring back the old copy.
CREATE TABLE IF NOT EXISTS `entries_bak_20261206dalga1` AS
	SELECT * FROM `entries`
	WHERE (type = 'page' AND slug = 'contact')
		OR (type = 'seo' AND slug = '/pricing')
		OR (type = 'faq' AND slug IN ('agotasoft-erp-yi-bugun-kullanabilir-miyim', 'ucretsiz-demo-veya-deneme-suresi-var-mi'));

UPDATE entries SET data_json = JSON_SET(data_json,
	'$.hero_subtitle', 'Ürünlerimiz, ERP pilotu ya da bir proje için yazın.',
	'$.form_intro', 'Formu doldurun, en kısa sürede size dönelim. Ödeme almıyoruz; fiyat ve pilot sorularınızı da buradan iletebilirsiniz.')
WHERE type = 'page' AND slug = 'contact';

UPDATE entries SET data_json = JSON_SET(data_json,
	'$.description', 'Yayındaki hazır ürünlerin başlangıç fiyatları. AgotaSoft ERP pilot aşamasında; fiyatı pilottan sonra açıklanacak. Online ödeme alınmaz.',
	'$.keywords', 'AgotaSoft fiyat, ön muhasebe fiyat, ERP pilot')
WHERE type = 'seo' AND slug = '/pricing';

UPDATE entries SET data_json = JSON_SET(data_json,
	'$.answer', 'Henüz hayır. AgotaSoft ERP pilot aşamasında; V1 Mart 2027\'de çıkacak. Pilota başvurmak için iletişim formunu doldurun.')
WHERE type = 'faq' AND slug = 'agotasoft-erp-yi-bugun-kullanabilir-miyim';

UPDATE entries SET data_json = JSON_SET(data_json,
	'$.answer', 'Yayındaki ürünlerimizin çoğunda ücretsiz demo ya da deneme var; süre ürüne göre değişir. AgotaSoft ERP pilot aşamasında: pilota başvurmak için formu doldurun.')
WHERE type = 'faq' AND slug = 'ucretsiz-demo-veya-deneme-suresi-var-mi';

-- Check: SELECT slug, JSON_EXTRACT(data_json, '$.answer') FROM entries WHERE type = 'faq' AND slug LIKE '%bugun%';
