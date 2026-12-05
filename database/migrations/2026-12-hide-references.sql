-- AgotaSoft CMS: hide the References (portfolio) section for now, 2026-12-06.
-- Ahmet: "şuan saas production gibi durmuyor bu proje referanslarını şimdilik kaldır, 10-20 olunca ekleriz".
-- The portfolio entries stay in the database; only the menu item and the footer link go, so the next
-- "JSON yayınla" does not bring them back. To undo: set the nav entry back to is_published = 1 and
-- re-add {"label":"Referanslar","url":"/portfolio"} to footer.col1_links (the /portfolio pages must be rebuilt too).

CREATE TABLE IF NOT EXISTS `entries_bak_20261206ref` AS SELECT * FROM `entries` WHERE type = 'nav';
CREATE TABLE IF NOT EXISTS `settings_bak_20261206ref` AS SELECT * FROM `settings` WHERE setting_key = 'footer';

UPDATE entries SET is_published = 0 WHERE type = 'nav' AND JSON_UNQUOTE(JSON_EXTRACT(data_json, '$.url')) IN ('portfolio', '/portfolio');
UPDATE settings SET setting_value = JSON_SET(setting_value, '$.col1_links', JSON_ARRAY(
	JSON_OBJECT('label', 'Hakkımızda', 'url', '/about-us'),
	JSON_OBJECT('label', 'Ekip', 'url', '/team'),
	JSON_OBJECT('label', 'İletişim', 'url', '/contact-us'),
	JSON_OBJECT('label', 'Çözümlerimiz', 'url', '/service'),
	JSON_OBJECT('label', 'Fiyatlandırma', 'url', '/pricing')
)) WHERE setting_key = 'footer';

-- SELECT title, is_published FROM entries WHERE type = 'nav' ORDER BY sort_order;
-- SELECT JSON_EXTRACT(setting_value, '$.col1_links') FROM settings WHERE setting_key = 'footer';
