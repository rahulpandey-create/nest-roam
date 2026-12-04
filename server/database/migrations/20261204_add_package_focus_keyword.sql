-- Nestroam Holidays: add focus keyword support to dynamically created tour packages.
-- Run once on the production database used by the Node.js backend.
ALTER TABLE `tour_packages`
  ADD COLUMN `focus_keyword` VARCHAR(180) NULL AFTER `meta_description`;

-- Backfill existing package records with a sensible default.
UPDATE `tour_packages`
SET `focus_keyword` = CONCAT(COALESCE(NULLIF(`destination`, ''), `title`), ' tour package')
WHERE `focus_keyword` IS NULL OR `focus_keyword` = '';
