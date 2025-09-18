
-- Drop indexes
DROP INDEX IF EXISTS idx_user_feedback_validation;
DROP INDEX IF EXISTS idx_whatsapp_sessions_phone;
DROP INDEX IF EXISTS idx_model_versions_active;
DROP INDEX IF EXISTS idx_guidance_steps_card_order;
DROP INDEX IF EXISTS idx_guidance_cards_disease_locale;
DROP INDEX IF EXISTS idx_outbreak_clusters_location;
DROP INDEX IF EXISTS idx_outbreak_clusters_disease;

-- Drop tables in reverse order
DROP TABLE IF EXISTS user_consents;
DROP TABLE IF EXISTS outbreak_alerts;
DROP TABLE IF EXISTS whatsapp_sessions;
DROP TABLE IF EXISTS model_versions;
DROP TABLE IF EXISTS guidance_steps;
DROP TABLE IF EXISTS guidance_cards;
DROP TABLE IF EXISTS outbreak_clusters;

-- Remove added columns
ALTER TABLE user_feedback DROP COLUMN validated_at;
ALTER TABLE user_feedback DROP COLUMN validated_by;
ALTER TABLE user_feedback DROP COLUMN validation_status;
ALTER TABLE user_feedback DROP COLUMN corrected_disease;
