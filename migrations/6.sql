
-- Insert sample guidance cards with steps
INSERT INTO guidance_cards (disease_name, locale, title, description) VALUES
('Apple_scab', 'en', 'Apple Scab Treatment Guide', 'Comprehensive treatment plan for managing apple scab disease'),
('Apple_scab', 'es', 'Guía de Tratamiento de Sarna del Manzano', 'Plan de tratamiento integral para el manejo de la sarna del manzano'),
('Apple_scab', 'hi', 'सेब स्कैब उपचार गाइड', 'सेब स्कैब रोग के प्रबंधन के लिए व्यापक उपचार योजना'),
('Tomato_early_blight', 'en', 'Early Blight Management', 'Step-by-step guide to control tomato early blight'),
('Tomato_early_blight', 'es', 'Manejo del Tizón Temprano', 'Guía paso a paso para controlar el tizón temprano del tomate'),
('Tomato_late_blight', 'en', 'Late Blight Emergency Treatment', 'Critical response guide for tomato late blight outbreaks');

-- Insert sample guidance steps for Apple Scab (English)
INSERT INTO guidance_steps (guidance_card_id, step_order, step_text, materials_needed, dosage_instructions, timing_info, safety_notes) VALUES
(1, 1, 'Remove and destroy all fallen leaves and infected fruit from around the tree base', 'Rake, garbage bags, pruning shears', NULL, 'Perform in fall after leaf drop and early spring before bud break', 'Wear gloves when handling infected material. Do not compost infected debris.'),
(1, 2, 'Apply dormant copper spray to all branches and trunk', 'Copper fungicide (copper sulfate or copper hydroxide)', '2-4 tablespoons per gallon of water', 'Apply during dormant season before buds swell', 'Avoid spraying on windy days. Wear protective equipment including gloves and eye protection.'),
(1, 3, 'Begin preventive fungicide applications at green tip stage', 'Systemic fungicide (myclobutanil or propiconazole)', 'Follow label directions - typically 1-2 tsp per gallon', 'Start when green tips are visible, repeat every 10-14 days', 'Do not spray during bloom to protect pollinators. Read and follow all label instructions.'),
(1, 4, 'Improve air circulation by pruning dense branches', 'Pruning shears, loppers, disinfectant', NULL, 'Prune during dormant season for best results', 'Disinfect tools between cuts with 70% alcohol to prevent disease spread.');

-- Insert sample guidance steps for Tomato Early Blight (English)
INSERT INTO guidance_steps (guidance_card_id, step_order, step_text, materials_needed, dosage_instructions, timing_info, safety_notes) VALUES
(4, 1, 'Immediately remove all affected lower leaves showing brown spots', 'Clean pruning shears, disinfectant', NULL, 'Remove as soon as symptoms appear', 'Disinfect pruning tools between plants with 70% isopropyl alcohol.'),
(4, 2, 'Apply copper-based fungicide to all foliage', 'Copper fungicide spray', '1-2 tablespoons per gallon of water', 'Apply in early morning or evening', 'Avoid spraying during hot sunny periods to prevent leaf burn. Wear protective clothing.'),
(4, 3, 'Install stakes and apply mulch around plants', 'Plant stakes, organic mulch (straw or wood chips)', NULL, 'Install stakes early in season, apply 2-3 inch mulch layer', 'Keep mulch 2 inches away from plant stem to prevent moisture buildup.'),
(4, 4, 'Water at soil level using drip irrigation or soaker hoses', 'Drip irrigation system or soaker hoses', NULL, 'Water early morning, avoid late evening watering', 'Never water overhead as wet foliage promotes disease development.');

-- Insert sample outbreak clusters
INSERT INTO outbreak_clusters (cluster_id, disease_name, latitude, longitude, radius_km, event_count, severity_level, status, first_detected_at) VALUES
('cluster_001', 'Tomato_late_blight', 40.7128, -74.0060, 5.2, 8, 'critical', 'active', datetime('now', '-2 hours')),
('cluster_002', 'Apple_scab', 42.3601, -71.0589, 8.1, 12, 'medium', 'active', datetime('now', '-5 hours')),
('cluster_003', 'Pepper_bacterial_spot', 34.0522, -118.2437, 3.7, 5, 'medium', 'active', datetime('now', '-1 day')),
('cluster_004', 'Grape_black_rot', 38.9072, -77.0369, 6.3, 7, 'high', 'monitoring', datetime('now', '-3 days'));

-- Insert sample user feedback for admin review
INSERT INTO user_feedback (diagnosis_id, is_helpful, effectiveness_rating, comments, validation_status) VALUES
(1, FALSE, 2, 'The diagnosis was incorrect. This looks more like bacterial wilt than early blight.', 'pending'),
(2, TRUE, 4, 'Treatment worked well but took longer than expected.', 'pending'),
(3, FALSE, 1, 'Completely wrong identification. Plant was healthy.', 'pending');

-- Insert sample WhatsApp sessions
INSERT INTO whatsapp_sessions (phone_number, session_id, current_state, context_data) VALUES
('+1234567890', 'session_001', 'awaiting_treatment_confirmation', '{"disease": "Tomato_early_blight", "step": 2}'),
('+1555123456', 'session_002', 'image_analysis', '{"uploaded_at": "2023-11-20T10:30:00Z"}'),
('+1987654321', 'session_003', 'completed', '{"diagnosis": "Apple_scab", "feedback_given": true}');

-- Insert sample outbreak alerts
INSERT INTO outbreak_alerts (cluster_id, alert_type, title, message, severity, target_radius_km, sent_count) VALUES
('cluster_001', 'outbreak_warning', 'Late Blight Alert - Immediate Action Required', 'Critical late blight outbreak detected in your area. Check your tomato crops immediately and apply emergency treatment if symptoms are visible.', 'critical', 10.0, 47),
('cluster_002', 'preventive_notice', 'Apple Scab Activity Increase', 'Increased apple scab activity reported in your region. Consider preventive fungicide applications.', 'medium', 15.0, 23);

-- Insert sample user consents
INSERT INTO user_consents (user_identifier, consent_type, is_granted, granted_at, ip_address) VALUES
('user_001', 'image_upload', TRUE, datetime('now', '-1 hour'), '192.168.1.100'),
('user_001', 'location_tracking', TRUE, datetime('now', '-1 hour'), '192.168.1.100'),
('user_002', 'image_upload', TRUE, datetime('now', '-2 hours'), '10.0.0.50'),
('user_002', 'location_tracking', FALSE, NULL, '10.0.0.50');
