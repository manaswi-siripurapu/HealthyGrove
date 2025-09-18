
CREATE TABLE plant_diseases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  common_name TEXT,
  crop_type TEXT,
  severity_level TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE diagnoses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  predicted_disease TEXT NOT NULL,
  confidence REAL NOT NULL,
  plant_type TEXT,
  user_location TEXT,
  latitude REAL,
  longitude REAL,
  is_confirmed BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE treatment_guides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  disease_name TEXT NOT NULL,
  crop_type TEXT,
  treatment_steps TEXT NOT NULL,
  materials_needed TEXT,
  dosage_instructions TEXT,
  safety_notes TEXT,
  language_code TEXT DEFAULT 'en',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  diagnosis_id INTEGER NOT NULL,
  is_helpful BOOLEAN,
  effectiveness_rating INTEGER,
  comments TEXT,
  follow_up_image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample disease data
INSERT INTO plant_diseases (name, description, common_name, crop_type, severity_level) VALUES
('Apple_scab', 'Fungal disease causing dark spots on leaves and fruit', 'Apple Scab', 'Apple', 'High'),
('Apple_black_rot', 'Fungal disease causing fruit rot and leaf spots', 'Black Rot', 'Apple', 'High'),
('Apple_cedar_apple_rust', 'Fungal disease causing orange spots on leaves', 'Cedar Apple Rust', 'Apple', 'Medium'),
('Apple_healthy', 'Healthy apple plant with no visible diseases', 'Healthy Apple', 'Apple', 'None'),
('Tomato_bacterial_spot', 'Bacterial infection causing dark spots on leaves and fruit', 'Bacterial Spot', 'Tomato', 'High'),
('Tomato_early_blight', 'Fungal disease causing brown spots with concentric rings', 'Early Blight', 'Tomato', 'Medium'),
('Tomato_late_blight', 'Devastating fungal disease causing water-soaked lesions', 'Late Blight', 'Tomato', 'Very High'),
('Tomato_leaf_mold', 'Fungal disease causing yellow patches and mold on leaves', 'Leaf Mold', 'Tomato', 'Medium'),
('Tomato_healthy', 'Healthy tomato plant with no visible diseases', 'Healthy Tomato', 'Tomato', 'None');

-- Insert sample treatment guides
INSERT INTO treatment_guides (disease_name, crop_type, treatment_steps, materials_needed, dosage_instructions, safety_notes) VALUES
('Apple_scab', 'Apple', '1. Remove and destroy infected leaves and fruit\n2. Apply fungicide spray during bud break\n3. Ensure proper air circulation\n4. Apply preventive fungicide treatments', 'Copper-based fungicide, pruning shears, protective gear', 'Mix 2-3 tablespoons per gallon of water, spray every 7-14 days', 'Wear protective clothing and avoid spraying in windy conditions'),
('Tomato_early_blight', 'Tomato', '1. Remove affected leaves immediately\n2. Improve air circulation around plants\n3. Apply fungicide spray\n4. Mulch around plants to prevent soil splash', 'Fungicide containing chlorothalonil, mulch, pruning shears', 'Follow label instructions, typically 1-2 tablespoons per gallon', 'Do not spray during hot sunny conditions, wear protective equipment'),
('Tomato_late_blight', 'Tomato', '1. Remove and destroy all infected plant material\n2. Apply copper-based fungicide immediately\n3. Improve drainage and air circulation\n4. Consider removing severely affected plants', 'Copper fungicide, protective gear, disposal bags', 'Apply every 5-7 days during infection period', 'This disease spreads rapidly - act quickly and dispose of infected material safely');
