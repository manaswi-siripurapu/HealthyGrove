
-- Enhanced guidance steps with comprehensive IPM treatment methods
INSERT INTO guidance_steps (guidance_card_id, step_order, step_text, materials_needed, dosage_instructions, timing_info, safety_notes, pre_harvest_interval) VALUES

-- Apple Scab English Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 1, 'Remove all fallen leaves and infected fruit from under the tree. This breaks the disease cycle by eliminating the source of spores.', 'Rake, collection bags, pruning shears', 'Collect all debris - do not compost infected material', 'Start in fall after leaf drop, continue through winter', 'Burn or bury infected material at least 2 feet deep. Do not add to compost pile.', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 2, 'Apply dormant copper spray before bud break in early spring to kill overwintering spores.', 'Copper sulfate or copper hydroxide fungicide, spray equipment', 'Mix 2-3 tablespoons per gallon of water. Apply thoroughly to all bark surfaces', 'Apply when temperature is above 40°F and no rain expected for 24 hours', 'Wear protective clothing. Do not spray in windy conditions. Copper can stain clothing.', 'Not applicable for dormant spray'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 3, 'Begin regular preventive fungicide applications at green tip stage and continue every 7-14 days.', 'Captan, Myclobutanil, or other registered apple fungicide', 'Follow label instructions - typically 1-2 tablespoons per gallon', 'Start at green tip, continue through June. Spray more frequently during wet weather', 'Always read and follow label directions. Wear protective equipment.', '14-30 days depending on product'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 4, 'Prune trees to improve air circulation and reduce humidity around leaves.', 'Clean pruning shears, ladder, disinfectant', 'Remove water sprouts, crossing branches, and dense interior growth', 'Best done in late winter or early spring before growth starts', 'Disinfect tools between trees with 10% bleach solution', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'en'), 5, 'Plant scab-resistant apple varieties for long-term control and reduced chemical inputs.', 'Resistant varieties like Liberty, Enterprise, Freedom, or disease-resistant rootstock', 'Replace susceptible varieties gradually with resistant ones', 'Plant new trees in spring after frost danger passes', 'Choose varieties suited to your climate zone', 'Not applicable'),

-- Apple Scab Hindi Steps  
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'hi'), 1, 'पेड़ के नीचे गिरे हुए सभी पत्ते और संक्रमित फल हटा दें। यह बीजाणुओं के स्रोत को खत्म करके रोग चक्र को तोड़ता है।', 'रेक, संग्रह बैग, कैंची', 'सभी मलबा इकट्ठा करें - संक्रमित सामग्री को खाद में न डालें', 'पत्ता गिरने के बाद पतझड़ में शुरू करें, सर्दियों में जारी रखें', 'संक्रमित सामग्री को जलाएं या कम से कम 2 फीट गहरा दबाएं। खाद के ढेर में न डालें।', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'hi'), 2, 'शुरुआती वसंत में कली फूटने से पहले निष्क्रिय तांबा स्प्रे लगाएं।', 'कॉपर सल्फेट या कॉपर हाइड्रॉक्साइड कवकनाशी, स्प्रे उपकरण', '1 गैलन पानी में 2-3 चम्मच मिलाएं। सभी छाल की सतहों पर अच्छी तरह लगाएं', '40°F से अधिक तापमान में लगाएं और 24 घंटे बारिश न हो', 'सुरक्षात्मक कपड़े पहनें। हवा में स्प्रे न करें। तांबा कपड़ों पर दाग लगा सकता है।', 'निष्क्रिय स्प्रे के लिए लागू नहीं'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'hi'), 3, 'हरी नोक अवस्था में नियमित रोकथाम कवकनाशी लगाना शुरू करें और हर 7-14 दिन जारी रखें।', 'कैप्टन, माइक्लोब्यूटानिल, या अन्य पंजीकृत सेब कवकनाशी', 'लेबल निर्देशों का पालन करें - आमतौर पर 1-2 चम्मच प्रति गैलन', 'हरी नोक पर शुरू करें, जून तक जारी रखें। गीले मौसम में अधिक बार स्प्रे करें', 'हमेशा लेबल निर्देशों को पढ़ें और उनका पालन करें। सुरक्षात्मक उपकरण पहनें।', 'उत्पाद के आधार पर 14-30 दिन'),

-- Tomato Early Blight English Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 1, 'Remove affected lower leaves immediately when first symptoms appear. This prevents spore spread to healthy parts.', 'Clean pruning shears, disposal bags', 'Cut affected leaves at base, do not pull or tear', 'Check plants daily during warm, humid weather', 'Disinfect tools between plants. Dispose of removed leaves in trash, not compost.', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 2, 'Apply organic mulch around plants to prevent soil splash and reduce humidity at ground level.', 'Straw, grass clippings, or shredded leaves', 'Apply 2-3 inches thick, keep 2 inches away from plant stem', 'Apply after soil warms in late spring', 'Use only disease-free organic matter. Avoid fresh manure.', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 3, 'Install support stakes or cages to improve air circulation around plants.', 'Tomato cages, wooden stakes, soft ties', 'Install when plants are 6-12 inches tall', 'Install early in season before plants get large', 'Secure firmly to prevent damage during storms', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 4, 'Apply preventive copper-based fungicide every 7-10 days during humid conditions.', 'Copper sulfate or copper hydroxide fungicide', '1-2 tablespoons per gallon, spray all leaf surfaces', 'Start when plants are established, increase frequency in wet weather', 'Do not spray during bloom to protect pollinators. Apply in early morning or evening.', '1-3 days for copper products'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 5, 'Practice crop rotation - do not plant tomatoes in same location for 3-4 years.', 'Seeds of non-solanaceous crops (beans, lettuce, carrots)', 'Plant completely different crop families', 'Plan rotation before planting season', 'Avoid planting peppers, potatoes, or eggplant in rotation', 'Not applicable'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'en'), 6, 'Use beneficial bacteria spray to outcompete disease organisms naturally.', 'Bacillus subtilis or beneficial microorganism products', 'Follow product label - typically 1-2 teaspoons per gallon', 'Apply weekly as preventive measure', 'Safe for beneficial insects and humans. Can be used up to harvest.', '0 days - safe for immediate harvest'),

-- Tomato Early Blight Hindi Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'hi'), 1, 'पहले लक्षण दिखाई देने पर तुरंत प्रभावित निचली पत्तियों को हटा दें। यह स्वस्थ भागों में बीजाणु फैलने से रोकता है।', 'साफ कैंची, निपटान बैग', 'प्रभावित पत्तियों को आधार से काटें, खींचें या फाड़ें नहीं', 'गर्म, आर्द्र मौसम में रोज पौधों की जांच करें', 'पौधों के बीच उपकरणों को कीटाणुरहित करें। हटाई गई पत्तियों को कचरे में डालें, खाद में नहीं।', 'लागू नहीं'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'hi'), 2, 'मिट्टी के छींटे को रोकने और जमीनी स्तर पर नमी कम करने के लिए पौधों के चारों ओर जैविक मल्च लगाएं।', 'भूसा, घास की कतरन, या कटी हुई पत्तियां', '2-3 इंच मोटा लगाएं, पौधे के तने से 2 इंच दूर रखें', 'देर से वसंत में मिट्टी गर्म होने के बाद लगाएं', 'केवल रोग-मुक्त जैविक पदार्थ का उपयोग करें। ताजा खाद से बचें।', 'लागू नहीं'),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'hi'), 3, 'पौधों के चारों ओर हवा के संचार में सुधार के लिए सहारे की छड़ें या पिंजरे लगाएं।', 'टमाटर पिंजरे, लकड़ी की छड़ें, मुलायम बांधने वाली रस्सी', 'पौधे 6-12 इंच लंबे होने पर लगाएं', 'पौधे बड़े होने से पहले मौसम की शुरुआत में लगाएं', 'तूफान के दौरान नुकसान से बचने के लिए मजबूती से बांधें', 'लागू नहीं'),

-- Telugu Steps
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'te'), 1, 'చెట్టు కింద పడిన అన్ని ఆకులు మరియు వ్యాధిగ్రస్త పండ్లను తొలగించండి. ఇది బీజాణువుల మూలాన్ని తొలగించడం ద్వారా వ్యాధి చక్రాన్ని విచ్ఛిన్నం చేస్తుంది.', 'కొమ్మ చీకటి, సేకరణ సంచులు, కత్తెర', 'అన్ని వ్యర్థాలను సేకరించండి - వ్యాధిగ్రస్త పదార్థాలను ఎరువులో వేయవద్దు', 'ఆకు రాలిన తర్వాత శరదృతువులో ప్రారంభించండి, శీతాకాలంలో కొనసాగించండి', 'వ్యాధిగ్రస్త పదార్థాలను కాల్చండి లేదా కనీసం 2 అడుగుల లోతుకు పాతిపెట్టండి।', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'te'), 1, 'మొదటి లక్షణాలు కనిపించినప్పుడు వెంటనే ప్రభావిత దిగువ ఆకులను తొలగించండి. ఇది ఆరోగ్యకరమైన భాగాలకు బీజాణువుల వ్యాప్తిని నిరోధిస్తుంది.', 'శుభ్రమైన కత్తెర, పారవేయడం సంచులు', 'ప్రభావిత ఆకులను అడుగు భాగంలో కత్తిరించండి, లాగవద్దు లేదా చింపవద్దు', 'వేడిమిగా, తేమగా ఉన్న వాతావరణంలో రోజూ మొక్కలను తనిఖీ చేయండి', 'మొక్కల మధ్య పరికరాలను క్రిమిరహితం చేయండి।', 'వర్తించదు'),

-- Tamil Steps  
((SELECT id FROM guidance_cards WHERE disease_name = 'Apple_scab' AND locale = 'ta'), 1, 'மரத்தின் கீழ் விழுந்த அனைத்து இலைகள் மற்றும் நோயுற்ற பழங்களை அகற்றவும். இது வித்துகளின் மூலத்தை அகற்றுவதன் மூலம் நோய் சுழற்சியை உடைக்கிறது.', 'கொத்து, சேகரிப்பு பைகள், கத்தரிக்கோல்', 'அனைத்து குப்பைகளையும் சேகரிக்கவும் - நோயுற்ற பொருட்களை உரத்தில் போடாதீர்கள்', 'இலை உதிர்வுக்குப் பிறகு இலையுதிர்காலத்தில் தொடங்கவும், குளிர்காலத்தில் தொடரவும்', 'நோயுற்ற பொருட்களை எரிக்கவும் அல்லது குறைந்தது 2 அடி ஆழத்தில் புதைக்கவும்।', NULL),

((SELECT id FROM guidance_cards WHERE disease_name = 'Tomato_early_blight' AND locale = 'ta'), 1, 'முதல் அறிகுறிகள் தோன்றும்போது உடனடியாக பாதிக்கப்பட்ட கீழ் இலைகளை அகற்றவும். இது ஆரோக்கியமான பகுதிகளுக்கு வித்து பரவுவதை தடுக்கிறது.', 'சுத்தமான கத்தரிக்கோல், அகற்றும் பைகள்', 'பாதிக்கப்பட்ட இலைகளை அடிப்பகுதியில் வெட்டவும், இழுக்கவோ கிழிக்கவோ வேண்டாம்', 'வெப்பமான, ஈரப்பதமான வானிலையில் தினமும் செடிகளை சரிபார்க்கவும்', 'செடிகளுக்கு இடையில் கருவிகளை கிருமி நீக்கம் செய்யவும்।', 'பொருந்தாது');
