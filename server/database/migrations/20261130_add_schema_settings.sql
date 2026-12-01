-- Run once against the existing production database before deploying the updated API.
-- Adds page-level schema controls for blog articles and tour packages.

ALTER TABLE `blogs`
  ADD COLUMN `schema_enabled` TINYINT(1) NOT NULL DEFAULT 1 AFTER `focus_keyword`,
  ADD COLUMN `schema_mode` VARCHAR(10) NOT NULL DEFAULT 'auto' AFTER `schema_enabled`,
  ADD COLUMN `schema_custom_json` JSON NULL AFTER `schema_mode`;

ALTER TABLE `tour_packages`
  ADD COLUMN `schema_enabled` TINYINT(1) NOT NULL DEFAULT 1 AFTER `meta_description`,
  ADD COLUMN `schema_mode` VARCHAR(10) NOT NULL DEFAULT 'auto' AFTER `schema_enabled`,
  ADD COLUMN `schema_custom_json` JSON NULL AFTER `schema_mode`;
