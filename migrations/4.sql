
-- Enhanced outbreak mapping and geospatial features
CREATE TABLE outbreak_clusters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cluster_id TEXT NOT NULL,
  disease_name TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  radius_km REAL NOT NULL,
  event_count INTEGER NOT NULL,
  severity_level TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'active',
  first_detected_at DATETIME NOT NULL,
  last_updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Multilingual guidance system
CREATE TABLE guidance_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  disease_name TEXT NOT NULL,
  locale TEXT NOT NULL DEFAULT 'en',
  title TEXT NOT NULL,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE guidance_steps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guidance_card_id INTEGER NOT NULL,
  step_order INTEGER NOT NULL,
  step_text TEXT NOT NULL,
  image_url TEXT,
  audio_url TEXT,
  materials_needed TEXT,
  dosage_instructions TEXT,
  timing_info TEXT,
  safety_notes TEXT,
  pre_harvest_interval TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Model management and versioning
CREATE TABLE model_versions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version_number TEXT NOT NULL,
  model_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size_bytes INTEGER,
  accuracy_metrics TEXT,
  is_active BOOLEAN DEFAULT FALSE,
  min_app_version TEXT,
  release_notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Enhanced feedback with effectiveness tracking
ALTER TABLE user_feedback ADD COLUMN corrected_disease TEXT;
ALTER TABLE user_feedback ADD COLUMN validation_status TEXT DEFAULT 'pending';
ALTER TABLE user_feedback ADD COLUMN validated_by TEXT;
ALTER TABLE user_feedback ADD COLUMN validated_at DATETIME;

-- WhatsApp bot integration
CREATE TABLE whatsapp_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone_number TEXT NOT NULL,
  session_id TEXT NOT NULL,
  current_state TEXT DEFAULT 'initial',
  context_data TEXT,
  last_message_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Outbreak alerts and notifications
CREATE TABLE outbreak_alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cluster_id TEXT NOT NULL,
  alert_type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  severity TEXT DEFAULT 'medium',
  target_radius_km REAL,
  sent_count INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- User consent and privacy tracking
CREATE TABLE user_consents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_identifier TEXT NOT NULL,
  consent_type TEXT NOT NULL,
  is_granted BOOLEAN NOT NULL,
  granted_at DATETIME,
  ip_address TEXT,
  user_agent TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_outbreak_clusters_disease ON outbreak_clusters(disease_name);
CREATE INDEX idx_outbreak_clusters_location ON outbreak_clusters(latitude, longitude);
CREATE INDEX idx_guidance_cards_disease_locale ON guidance_cards(disease_name, locale);
CREATE INDEX idx_guidance_steps_card_order ON guidance_steps(guidance_card_id, step_order);
CREATE INDEX idx_model_versions_active ON model_versions(is_active);
CREATE INDEX idx_whatsapp_sessions_phone ON whatsapp_sessions(phone_number);
CREATE INDEX idx_user_feedback_validation ON user_feedback(validation_status);
