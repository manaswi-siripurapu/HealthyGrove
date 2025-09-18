
-- Clean up sample data
DELETE FROM user_consents;
DELETE FROM outbreak_alerts;
DELETE FROM whatsapp_sessions;
DELETE FROM user_feedback WHERE diagnosis_id IN (1, 2, 3);
DELETE FROM outbreak_clusters;
DELETE FROM guidance_steps;
DELETE FROM guidance_cards WHERE disease_name IN ('Apple_scab', 'Tomato_early_blight', 'Tomato_late_blight');
