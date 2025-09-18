
-- Insert sample diseases with enhanced information
INSERT INTO plant_diseases (name, description, common_name, crop_type, severity_level) VALUES
('Apple_scab', 'A fungal disease that affects apple trees, causing dark, scabby lesions on leaves, fruit, and sometimes twigs. Most common in areas with cool, moist springs.', 'Apple Scab', 'Apple', 'Medium'),
('Apple_black_rot', 'A serious fungal disease that causes black, circular spots on apple fruit and leaves, often leading to fruit mummification.', 'Apple Black Rot', 'Apple', 'High'),
('Tomato_early_blight', 'A common fungal disease affecting tomatoes, characterized by brown spots with concentric rings on lower leaves.', 'Tomato Early Blight', 'Tomato', 'Medium'),
('Tomato_late_blight', 'A devastating disease that can quickly destroy entire tomato crops if not managed properly. Caused by water mold.', 'Tomato Late Blight', 'Tomato', 'Critical'),
('Potato_early_blight', 'Fungal disease causing brown spots with target-like appearance on potato leaves, reducing yield significantly.', 'Potato Early Blight', 'Potato', 'Medium'),
('Grape_black_rot', 'Fungal disease affecting grapevines, causing black spots on leaves and fruit mummification.', 'Grape Black Rot', 'Grape', 'High'),
('Corn_northern_leaf_blight', 'Fungal disease causing long, elliptical lesions on corn leaves, reducing photosynthesis.', 'Northern Leaf Blight', 'Corn', 'Medium'),
('Pepper_bacterial_spot', 'Bacterial disease causing small, dark spots with yellow halos on pepper leaves and fruit.', 'Bacterial Spot', 'Pepper', 'Medium');

-- Insert sample guidance cards (English)
INSERT INTO guidance_cards (disease_name, locale, title, description) VALUES
('Apple_scab', 'en', 'Apple Scab Treatment Guide', 'Comprehensive treatment plan for managing apple scab disease'),
('Apple_scab', 'es', 'Guía de Tratamiento de Sarna del Manzano', 'Plan de tratamiento integral para el manejo de la sarna del manzano'),
('Apple_scab', 'hi', 'सेब स्कैब उपचार गाइड', 'सेब स्कैब रोग के प्रबंधन के लिए व्यापक उपचार योजना'),
('Tomato_early_blight', 'en', 'Early Blight Management', 'Step-by-step guide to control tomato early blight'),
('Tomato_early_blight', 'es', 'Manejo del Tizón Temprano', 'Guía paso a paso para controlar el tizón temprano del tomate'),
('Tomato_early_blight', 'hi', 'प्रारंभिक झुलसा प्रबंधन', 'टमाटर के प्रारंभिक झुलसा को नियंत्रित करने के लिए चरणबद्ध गाइड');

-- Insert sample model versions
INSERT INTO model_versions (version_number, model_type, file_url, file_size_bytes, accuracy_metrics, is_active, release_notes) VALUES
('v1.0.0', 'plant_disease_classifier', '/models/plant_disease_v1.tflite', 25600000, '{"accuracy": 0.89, "f1_score": 0.87}', TRUE, 'Initial release with 8 common crop diseases'),
('v1.1.0', 'plant_disease_classifier', '/models/plant_disease_v1_1.tflite', 28400000, '{"accuracy": 0.92, "f1_score": 0.90}', FALSE, 'Improved accuracy with additional training data');
