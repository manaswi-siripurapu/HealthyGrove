
-- Additional comprehensive treatment options continuing previous migration
INSERT INTO guidance_steps (guidance_card_id, step_order, step_text, materials_needed, dosage_instructions, timing_info, safety_notes, pre_harvest_interval) VALUES

-- Kannada Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'kn'), 1, 'ಮರದ ಕೆಳಗೆ ಬಿದ್ದ ಎಲ್ಲಾ ಎಲೆಗಳು ಮತ್ತು ಸೋಂಕಿತ ಹಣ್ಣುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ. ಇದು ಬೀಜಾಣುಗಳ ಮೂಲವನ್ನು ತೆಗೆದುಹಾಕುವ ಮೂಲಕ ರೋಗ ಚಕ್ರವನ್ನು ಮುರಿಯುತ್ತದೆ.', 'ಕುಂಟೆ, ಸಂಗ್ರಹ ಚೀಲಗಳು, ಕತ್ತರಿ', 'ಎಲ್ಲಾ ಅವಶೇಷಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ - ಸೋಂಕಿತ ವಸ್ತುಗಳನ್ನು ಗೊಬ್ಬರದಲ್ಲಿ ಹಾಕಬೇಡಿ', 'ಎಲೆ ಉದುರುವ ನಂತರ ಶರತ್ಕಾಲದಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ, ಚಳಿಗಾಲದಲ್ಲಿ ಮುಂದುವರಿಸಿ', 'ಸೋಂಕಿತ ವಸ್ತುಗಳನ್ನು ಸುಡಿ ಅಥವಾ ಕನಿಷ್ಠ 2 ಅಡಿ ಆಳಕ್ಕೆ ಹೂಳಿ.', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'kn'), 1, 'ಮೊದಲ ಲಕ್ಷಣಗಳು ಕಾಣಿಸಿದಾಗ ತಕ್ಷಣವೇ ಪ್ರಭಾವಿತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ. ಇದು ಆರೋಗ್ಯಕರ ಭಾಗಗಳಿಗೆ ಬೀಜಾಣು ಹರಡುವಿಕೆಯನ್ನು ತಡೆಯುತ್ತದೆ.', 'ಸ್ವಚ್ಛ ಕತ್ತರಿ, ವಿಲೇವಾರಿ ಚೀಲಗಳು', 'ಪ್ರಭಾವಿತ ಎಲೆಗಳನ್ನು ಬುಡದಲ್ಲಿ ಕತ್ತರಿಸಿ, ಎಳೆಯಬೇಡಿ ಅಥವಾ ಹರಿಯಬೇಡಿ', 'ಬೆಚ್ಚಗಿನ, ಆರ್ದ್ರ ವಾತಾವರಣದಲ್ಲಿ ಪ್ರತಿದಿನ ಸಸ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ', 'ಸಸ್ಯಗಳ ನಡುವೆ ಉಪಕರಣಗಳನ್ನು ಸೋಂಕುರಹಿತಗೊಳಿಸಿ.', 'ಅನ್ವಯಿಸುವುದಿಲ್ಲ'),

-- Malayalam Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'ml'), 1, 'മരത്തിനടിയിൽ വീണ എല്ലാ ഇലകളും രോഗബാധിതമായ പഴങ്ങളും നീക്കം ചെയ്യുക. ഇത് ബീജാണുക്കളുടെ ഉറവിടം ഇല്ലാതാക്കുന്നതിലൂടെ രോഗചക്രം തകർക്കുന്നു.', 'കുറടി, ശേഖരണ സഞ്ചികൾ, കത്രിക', 'എല്ലാ അവശിഷ്ടങ്ങളും ശേഖരിക്കുക - രോഗബാധിത വസ്തുക്കൾ കമ്പോസ്റ്റിൽ ഇടരുത്', 'ഇലകൾ കൊഴിഞ്ഞതിന് ശേഷം ശരത്കാലത്ത് ആരംഭിക്കുക, ശീതകാലത്ത് തുടരുക', 'രോഗബാധിത വസ്തുക്കൾ കത്തിക്കുക അല്ലെങ്കിൽ കുറഞ്ഞത് 2 അടി ആഴത്തിൽ കുഴിച്ചിടുക.', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'ml'), 1, 'ആദ്യ ലക്ഷണങ്ങൾ പ്രത്യക്ഷപ്പെടുമ്പോൾ ഉടനടി ബാധിച്ച താഴത്തെ ഇലകൾ നീക്കം ചെയ്യുക. ഇത് ആരോഗ്യമുള്ള ഭാഗങ്ങളിലേക്ക് ബീജാണു വ്യാപനം തടയുന്നു.', 'ശുദ്ധമായ കത്രിക, നിർമാർജന സഞ്ചികൾ', 'ബാധിച്ച ഇലകൾ അടിഭാഗത്ത് മുറിക്കുക, വലിക്കുകയോ കീറുകയോ ചെയ്യരുത്', 'ചൂടുള്ള, ഈർപ്പമുള്ള കാലാവസ്ഥയിൽ ദിവസവും ചെടികൾ പരിശോധിക്കുക', 'ചെടികൾക്കിടയിൽ ഉപകരണങ്ങൾ അണുനാശിനി ഉപയോഗിച്ച് വൃത്തിയാക്കുക.', 'ബാധകമല്ല'),

-- Marathi Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'mr'), 1, 'झाडाखाली पडलेली सर्व पाने आणि संक्रमित फळे काढून टाका. हे बीजाणूंचा स्रोत काढून टाकून रोगाचे चक्र मोडते.', 'पाकळी, संकलन पिशव्या, कातरणे', 'सर्व कचरा गोळा करा - संक्रमित सामग्री कंपोस्टमध्ये टाकू नका', 'पाने गळण्यानंतर शरद ऋतूमध्ये सुरू करा, हिवाळ्यात सुरू ठेवा', 'संक्रमित सामग्री जाळा किंवा किमान 2 फूट खोलीवर पुरा.', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'mr'), 1, 'पहिली लक्षणे दिसल्यावर तातडीने प्रभावित खालची पाने काढा. हे निरोगी भागांमध्ये बीजाणूंचा प्रसार रोखते.', 'स्वच्छ कातरणे, विल्हेवाट पिशव्या', 'प्रभावित पाने तळाशी कापा, ओढू नका किंवा फाडू नका', 'उबदार, दमट हवामानात दररोज झाडांची तपासणी करा', 'झाडांमध्ये उपकरणे निर्जंतुक करा.', 'लागू नाही'),

-- Advanced IPM techniques for all diseases
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 6, 'Encourage beneficial insects by planting diverse flowering plants nearby to create natural pest control.', 'Beneficial insect attractant flowers: marigolds, sweet alyssum, dill, fennel', 'Plant flowering strips within 50 feet of orchard', 'Plant in early spring, maintain through growing season', 'Choose non-invasive, local native plants when possible', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 7, 'Create physical barriers using row covers during high-risk periods to reduce spore contact.', 'Lightweight row cover fabric, support hoops', 'Install covers during wet, humid periods', 'Remove during flowering for pollination', 'Ensure adequate ventilation to prevent overheating', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 8, 'Apply neem oil as natural fungicide alternative with lower environmental impact.', 'Pure neem oil extract, emulsifier if needed', '1-2 tablespoons per gallon water, add drop of dish soap', 'Apply weekly, increase to twice weekly during outbreaks', 'Test on small area first. Do not apply in direct sunlight or when temperature exceeds 90°F', '0 days - safe up to harvest'),

-- Cultural control methods
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 7, 'Monitor weather conditions and increase fungicide frequency during extended wet periods.', 'Weather monitoring tools, rainfall gauge', 'Track humidity levels above 75% and rainfall patterns', 'Check daily during spring and early summer', 'Keep spray records for effective disease management', 'Varies by product used'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 9, 'Implement drip irrigation to keep foliage dry and reduce disease-favorable conditions.', 'Drip irrigation tubing, timers, emitters', 'Install at soil level, water early morning', 'Set up before planting for best results', 'Check system regularly for clogs or leaks', 'Not applicable');
