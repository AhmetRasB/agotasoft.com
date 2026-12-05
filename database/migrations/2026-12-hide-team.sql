-- AgotaSoft CMS: hide the team page for now, 2026-12-06 (Ahmet: "ekibi de kaldırmalısın").
-- Team entries stay in the database; only the menu item and the footer link go, so the next
-- "JSON yayınla" does not bring them back. To undo: nav entry is_published = 1, re-add
-- {"label":"Ekip","url":"/team"} to footer.col1_links, rebuild the /team pages from git history.

CREATE TABLE IF NOT EXISTS `entries_bak_20261206team` AS SELECT * FROM `entries` WHERE type = 'nav';
CREATE TABLE IF NOT EXISTS `settings_bak_20261206team` AS SELECT * FROM `settings` WHERE setting_key = 'footer';

UPDATE entries SET is_published = 0 WHERE type = 'nav' AND JSON_UNQUOTE(JSON_EXTRACT(data_json, '$.url')) IN ('team', '/team');
UPDATE settings SET setting_value = JSON_SET(setting_value, '$.col1_links', JSON_ARRAY(
	JSON_OBJECT('label', 'Hakkımızda', 'url', '/about-us'),
	JSON_OBJECT('label', 'İletişim', 'url', '/contact-us'),
	JSON_OBJECT('label', 'Çözümlerimiz', 'url', '/service'),
	JSON_OBJECT('label', 'Fiyatlandırma', 'url', '/pricing')
)) WHERE setting_key = 'footer';

-- SELECT title, is_published FROM entries WHERE type = 'nav' ORDER BY sort_order;
