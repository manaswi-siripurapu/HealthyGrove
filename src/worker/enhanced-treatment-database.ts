// Enhanced Treatment Database - Comprehensive plant disease treatment information
// Based on Integrated Pest Management principles and agricultural extension knowledge

export interface TreatmentMethod {
  category: 'cultural' | 'biological' | 'mechanical' | 'chemical' | 'prevention';
  method: string;
  description: string;
  materials: string[];
  application: string;
  timing: string;
  safety: string;
  effectiveness: 'high' | 'medium' | 'low';
  cost: 'low' | 'medium' | 'high';
  environmental_impact: 'low' | 'medium' | 'high';
}

export interface EnhancedDiseaseInfo {
  disease_name: string;
  common_names: { [locale: string]: string };
  symptoms: string;
  causes: string;
  prevention_methods: TreatmentMethod[];
  treatment_methods: TreatmentMethod[];
  organic_alternatives: TreatmentMethod[];
  emergency_treatments: TreatmentMethod[];
  farmer_friendly_tips: string[];
}

export const comprehensiveTreatmentDatabase: EnhancedDiseaseInfo[] = [
  {
    disease_name: 'Apple_scab',
    common_names: {
      en: 'Apple Scab',
      hi: 'सेब की पपड़ी रोग',
      te: 'యాపిల్ స్కాబ్ వ్యాధి',
      ta: 'ஆப்பிள் ஸ்கேப் நோய்',
      kn: 'ಆಪಲ್ ಸ್ಕಾಬ್ ರೋಗ',
      ml: 'ആപ്പിൾ സ്കാബ് രോഗം',
      mr: 'सफरचंदाचा स्कॅब रोग'
    },
    symptoms: 'Dark, olive-green to black spots on leaves and fruit, leaf yellowing and early drop, scab-like lesions on fruit surface',
    causes: 'Fungal infection caused by Venturia inaequalis, spreads through water splash and humid conditions',
    prevention_methods: [
      {
        category: 'cultural',
        method: 'Sanitation',
        description: 'Remove fallen leaves and infected fruit regularly',
        materials: ['Rake', 'Collection bags', 'Disposal materials'],
        application: 'Collect all fallen debris, burn or bury deeply',
        timing: 'Fall through winter, continue in spring',
        safety: 'No chemical exposure, safe for immediate area use',
        effectiveness: 'high',
        cost: 'low',
        environmental_impact: 'low'
      },
      {
        category: 'cultural',
        method: 'Pruning',
        description: 'Improve air circulation through proper tree pruning',
        materials: ['Clean pruning shears', 'Ladder', 'Disinfectant'],
        application: 'Remove crossing branches, water sprouts, dense growth',
        timing: 'Late winter before bud break',
        safety: 'Disinfect tools between trees to prevent spread',
        effectiveness: 'medium',
        cost: 'low',
        environmental_impact: 'low'
      },
      {
        category: 'prevention',
        method: 'Resistant Varieties',
        description: 'Plant scab-resistant apple cultivars',
        materials: ['Resistant variety trees: Liberty, Enterprise, Freedom'],
        application: 'Replace susceptible varieties gradually',
        timing: 'Plant in spring after frost danger',
        safety: 'No chemicals needed, long-term solution',
        effectiveness: 'high',
        cost: 'medium',
        environmental_impact: 'low'
      }
    ],
    treatment_methods: [
      {
        category: 'chemical',
        method: 'Copper Fungicide',
        description: 'Apply copper-based fungicide for control',
        materials: ['Copper sulfate', 'Spray equipment', 'Protective gear'],
        application: '2-3 tablespoons per gallon water, thorough coverage',
        timing: 'Dormant spray before bud break, then every 7-14 days',
        safety: 'Wear protective clothing, avoid windy conditions',
        effectiveness: 'high',
        cost: 'medium',
        environmental_impact: 'medium'
      },
      {
        category: 'biological',
        method: 'Beneficial Microorganisms',
        description: 'Use beneficial bacteria and fungi to outcompete pathogens',
        materials: ['Bacillus subtilis products', 'Sprayer'],
        application: '1-2 teaspoons per gallon, spray all surfaces',
        timing: 'Weekly applications during growing season',
        safety: 'Safe for humans, animals, beneficial insects',
        effectiveness: 'medium',
        cost: 'medium',
        environmental_impact: 'low'
      }
    ],
    organic_alternatives: [
      {
        category: 'biological',
        method: 'Neem Oil',
        description: 'Natural fungicide from neem tree extracts',
        materials: ['Pure neem oil', 'Emulsifier', 'Sprayer'],
        application: '1-2 tablespoons per gallon with drop of soap',
        timing: 'Weekly applications, avoid direct sunlight',
        safety: 'Test small area first, do not apply over 90°F',
        effectiveness: 'medium',
        cost: 'medium',
        environmental_impact: 'low'
      },
      {
        category: 'cultural',
        method: 'Baking Soda Spray',
        description: 'Homemade alkaline spray to prevent fungal growth',
        materials: ['Baking soda', 'Liquid soap', 'Water'],
        application: '1 tablespoon baking soda + 1/2 tsp soap per gallon',
        timing: 'Every 7-10 days during humid periods',
        safety: 'Completely safe, food-grade ingredients',
        effectiveness: 'low',
        cost: 'low',
        environmental_impact: 'low'
      }
    ],
    emergency_treatments: [
      {
        category: 'chemical',
        method: 'Systemic Fungicide',
        description: 'Fast-acting systemic treatment for severe infections',
        materials: ['Myclobutanil or similar systemic fungicide'],
        application: 'Follow label rates exactly, thorough coverage',
        timing: 'At first sign of outbreak, repeat as per label',
        safety: 'Strictly follow label, wear full protective equipment',
        effectiveness: 'high',
        cost: 'high',
        environmental_impact: 'high'
      }
    ],
    farmer_friendly_tips: [
      'Start with cleanliness - most problems begin with poor sanitation',
      'Weather matters - spray more often during wet, humid periods',
      'Prevention costs less than cure - invest in resistant varieties',
      'Mix treatments - combine cultural and biological methods for best results',
      'Keep records - track what works in your specific conditions',
      'Time applications properly - early prevention is more effective than late treatment'
    ]
  },
  {
    disease_name: 'Tomato_early_blight',
    common_names: {
      en: 'Tomato Early Blight',
      hi: 'टमाटर की प्रारंभिक झुलसा',
      te: 'టొమాటో ముందస్తు దహన వ్యాధి',
      ta: 'தக்காளி ஆரம்ப கருகல் நோய்',
      kn: 'ಟೊಮೇಟೊ ಆರಂಭಿಕ ಬ್ಲೈಟ್',
      ml: 'തക്കാളി ആദ്യകാല ബ്ലൈറ്റ്',
      mr: 'टोमॅटो लवकर ब्लाइट'
    },
    symptoms: 'Brown spots with concentric rings on lower leaves, yellowing and dropping of affected leaves, dark lesions on stems and fruit',
    causes: 'Fungal infection by Alternaria solani, favored by warm temperatures (75-85°F) and high humidity',
    prevention_methods: [
      {
        category: 'cultural',
        method: 'Crop Rotation',
        description: 'Avoid planting tomatoes in same location for 3-4 years',
        materials: ['Seeds of non-solanaceous crops'],
        application: 'Plant beans, lettuce, carrots, or other non-related crops',
        timing: 'Plan rotation schedule before planting season',
        safety: 'No chemicals, completely natural approach',
        effectiveness: 'high',
        cost: 'low',
        environmental_impact: 'low'
      },
      {
        category: 'mechanical',
        method: 'Mulching',
        description: 'Apply organic mulch to prevent soil splash',
        materials: ['Straw', 'Grass clippings', 'Shredded leaves'],
        application: '2-3 inches thick, 2 inches from plant stem',
        timing: 'After soil warms in late spring',
        safety: 'Use only disease-free organic matter',
        effectiveness: 'medium',
        cost: 'low',
        environmental_impact: 'low'
      },
      {
        category: 'mechanical',
        method: 'Plant Support',
        description: 'Use stakes or cages to improve air circulation',
        materials: ['Tomato cages', 'Stakes', 'Soft ties'],
        application: 'Install when plants are 6-12 inches tall',
        timing: 'Early in season before plants get large',
        safety: 'Secure firmly to prevent storm damage',
        effectiveness: 'medium',
        cost: 'low',
        environmental_impact: 'low'
      }
    ],
    treatment_methods: [
      {
        category: 'cultural',
        method: 'Leaf Removal',
        description: 'Remove affected leaves immediately',
        materials: ['Clean pruning shears', 'Disposal bags'],
        application: 'Cut at base, do not pull or tear',
        timing: 'At first sign of symptoms, continue monitoring',
        safety: 'Disinfect tools between plants',
        effectiveness: 'high',
        cost: 'low',
        environmental_impact: 'low'
      },
      {
        category: 'biological',
        method: 'Beneficial Bacteria',
        description: 'Apply beneficial microorganisms',
        materials: ['Bacillus subtilis products'],
        application: '1-2 teaspoons per gallon water',
        timing: 'Weekly as preventive, twice weekly during outbreak',
        safety: 'Safe for humans and beneficial insects',
        effectiveness: 'medium',
        cost: 'medium',
        environmental_impact: 'low'
      }
    ],
    organic_alternatives: [
      {
        category: 'biological',
        method: 'Compost Tea',
        description: 'Fermented compost extract with beneficial microbes',
        materials: ['Quality compost', 'Water', 'Cloth strainer'],
        application: 'Soak compost 3-7 days, strain and spray',
        timing: 'Weekly applications throughout growing season',
        safety: 'Use only well-aged, pathogen-free compost',
        effectiveness: 'medium',
        cost: 'low',
        environmental_impact: 'low'
      },
      {
        category: 'mechanical',
        method: 'Row Covers',
        description: 'Physical barrier during high-risk periods',
        materials: ['Lightweight fabric covers', 'Support hoops'],
        application: 'Cover during wet, humid periods',
        timing: 'Remove during flowering for pollination',
        safety: 'Ensure adequate ventilation',
        effectiveness: 'medium',
        cost: 'medium',
        environmental_impact: 'low'
      }
    ],
    emergency_treatments: [
      {
        category: 'chemical',
        method: 'Chlorothalonil Fungicide',
        description: 'Broad-spectrum contact fungicide for severe cases',
        materials: ['Chlorothalonil-based fungicide', 'Sprayer', 'Protective gear'],
        application: 'Follow label rates, ensure complete coverage',
        timing: 'Apply immediately at outbreak, repeat per label',
        safety: 'Wear full protective equipment, follow all label precautions',
        effectiveness: 'high',
        cost: 'medium',
        environmental_impact: 'medium'
      }
    ],
    farmer_friendly_tips: [
      'Water at soil level, not on leaves - wet leaves invite disease',
      'Morning watering helps leaves dry quickly',
      'Space plants properly for good air flow',
      'Check plants daily during humid weather',
      'Remove bottom branches to prevent soil splash',
      'Healthy soil grows healthy plants - add compost regularly'
    ]
  }
];

// Simple language translations for common farming terms
export const farmingTermTranslations = {
  // Materials and tools
  sprayer: {
    hi: 'स्प्रेयर',
    te: 'స్ప్రేయర్',
    ta: 'தெளிப்பான்',
    kn: 'ಸ್ಪ್ರೇಯರ್',
    ml: 'സ്പ്രേയർ',
    mr: 'स्प्रेयर'
  },
  // Timing
  weekly: {
    hi: 'साप्ताहिक',
    te: 'వారానికి',
    ta: 'வாராந்திர',
    kn: 'ವಾರಕ್ಕೊಮ್ಮೆ',
    ml: 'ആഴ്ചതോറും',
    mr: 'साप्ताहिक'
  },
  // Application methods
  spray_thoroughly: {
    hi: 'अच्छी तरह स्प्रे करें',
    te: 'బాగా స్ప్రే చేయండి',
    ta: 'நன்றாக தெளிக்கவும்',
    kn: 'ಚೆನ್ನಾಗಿ ಸ್ಪ್ರೇ ಮಾಡಿ',
    ml: 'നന്നായി സ്പ്രേ ചെയ്യുക',
    mr: 'चांगल्या प्रकारे स्प्रे करा'
  }
};
