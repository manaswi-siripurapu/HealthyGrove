
DELETE FROM model_versions;
DELETE FROM guidance_cards;
DELETE FROM plant_diseases WHERE name IN ('Apple_scab', 'Apple_black_rot', 'Tomato_early_blight', 'Tomato_late_blight', 'Potato_early_blight', 'Grape_black_rot', 'Corn_northern_leaf_blight', 'Pepper_bacterial_spot');
