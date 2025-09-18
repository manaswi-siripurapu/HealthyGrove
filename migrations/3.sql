
-- Insert sample treatment guides
INSERT INTO treatment_guides (disease_name, crop_type, treatment_steps, materials_needed, dosage_instructions, safety_notes) VALUES
('Apple_scab', 'Apple', '1. Remove and destroy fallen leaves and infected fruit
2. Apply dormant season copper spray before bud break
3. Begin fungicide applications at green tip stage
4. Continue regular sprays through growing season
5. Prune for improved air circulation', 'Copper fungicide, pruning tools, rake for cleanup', 'Apply copper fungicide according to label directions, typically 2-4 tablespoons per gallon of water', 'Wear protective equipment when applying fungicides. Do not spray during bloom to protect pollinators.'),

('Apple_black_rot', 'Apple', '1. Prune infected branches immediately, cutting 6 inches below visible infection
2. Remove and destroy all infected fruit and debris
3. Apply copper-based fungicide during dormant season
4. Begin preventive sprays at bud break
5. Continue applications every 10-14 days during wet weather', 'Copper fungicide, pruning shears, disposal bags', 'Mix copper fungicide at 3-4 tablespoons per gallon. Apply thoroughly to all plant surfaces', 'Disinfect pruning tools between cuts with 10% bleach solution. Burn or bury infected material away from orchard.'),

('Tomato_early_blight', 'Tomato', '1. Remove affected lower leaves immediately
2. Apply copper or chlorothalonil-based fungicide
3. Stake plants and mulch to reduce soil splash
4. Water at soil level, not on leaves
5. Apply fungicide every 7-14 days during wet weather', 'Copper fungicide or chlorothalonil, pruning shears, mulch, plant stakes', 'Mix fungicide according to label - typically 1-2 tablespoons per gallon for copper fungicides', 'Apply fungicides in calm weather. Avoid spraying during hot sunny periods to prevent leaf burn.'),

('Tomato_late_blight', 'Tomato', '1. Remove infected plants immediately and destroy
2. Apply copper-based fungicide preventively to healthy plants
3. Avoid overhead watering completely
4. Increase spacing between plants for air circulation
5. Monitor daily and act quickly on new infections', 'Copper fungicide, plastic bags for disposal, spacing stakes', 'Apply copper fungicide at maximum label rate - typically 4-6 tablespoons per gallon', 'This is an extremely contagious disease. Avoid working in fields when plants are wet. Disinfect tools and clothing.'),

('Potato_early_blight', 'Potato', '1. Apply preventive fungicide sprays starting early in season
2. Remove infected foliage immediately
3. Hill soil around plants to protect tubers
4. Rotate crops to break disease cycle
5. Harvest tubers in dry conditions', 'Chlorothalonil or copper fungicide, hilling tools', 'Apply fungicide every 7-10 days, following label rates of 2-3 tablespoons per gallon', 'Store harvested potatoes in cool, dry, dark conditions. Cure for 10-14 days before storage.');
