// Plant Disease Classification System
// Simulates a lightweight PyTorch-based plant disease detection model
// Without using large language models or external APIs

interface ImageAnalysis {
  disease_name: string;
  confidence: number;
  plant_type: string;
  symptoms: string;
  severity: string;
  recommendations: string[];
}

interface ColorProfile {
  dominant_colors: string[];
  has_spots: boolean;
  has_discoloration: boolean;
  has_wilting: boolean;
}

// Mock image analysis that simulates computer vision analysis
// In a real implementation, this would process actual image data
function analyzeImageFeatures(imageBase64: string): ColorProfile {
  // Simulate feature extraction from image
  // This is a mock implementation that would be replaced with actual CV processing
  const imageLength = imageBase64.length;
  const hash = imageLength % 1000;
  
  // Simulate different visual patterns based on image characteristics
  const profiles: ColorProfile[] = [
    {
      dominant_colors: ['brown', 'yellow', 'green'],
      has_spots: true,
      has_discoloration: true,
      has_wilting: false
    },
    {
      dominant_colors: ['black', 'brown', 'green'],
      has_spots: true,
      has_discoloration: true,
      has_wilting: true
    },
    {
      dominant_colors: ['white', 'gray', 'green'],
      has_spots: false,
      has_discoloration: true,
      has_wilting: false
    },
    {
      dominant_colors: ['yellow', 'brown', 'green'],
      has_spots: false,
      has_discoloration: true,
      has_wilting: true
    },
    {
      dominant_colors: ['red', 'brown', 'green'],
      has_spots: true,
      has_discoloration: false,
      has_wilting: false
    }
  ];
  
  return profiles[hash % profiles.length];
}

// Disease classification rules based on visual features
const diseasePatterns = [
  {
    disease: 'Apple_scab',
    plant_type: 'Apple',
    conditions: {
      dominant_colors: ['brown', 'black'],
      has_spots: true,
      has_discoloration: true
    },
    confidence_base: 85,
    symptoms: 'Dark, scabby lesions on leaves and fruit',
    severity: 'Medium',
    recommendations: [
      'Remove fallen leaves and infected fruit',
      'Apply copper-based fungicide',
      'Improve air circulation around trees'
    ]
  },
  {
    disease: 'Apple_black_rot',
    plant_type: 'Apple',
    conditions: {
      dominant_colors: ['black', 'brown'],
      has_spots: true,
      has_wilting: true
    },
    confidence_base: 80,
    symptoms: 'Black, circular spots with concentric rings',
    severity: 'High',
    recommendations: [
      'Prune infected branches immediately',
      'Apply appropriate fungicide treatment',
      'Remove and destroy infected plant material'
    ]
  },
  {
    disease: 'Tomato_early_blight',
    plant_type: 'Tomato',
    conditions: {
      dominant_colors: ['brown', 'yellow'],
      has_spots: true,
      has_discoloration: true
    },
    confidence_base: 82,
    symptoms: 'Brown spots with concentric rings on lower leaves',
    severity: 'Medium',
    recommendations: [
      'Remove affected leaves immediately',
      'Apply copper or chlorothalonil fungicide',
      'Ensure proper spacing for air circulation'
    ]
  },
  {
    disease: 'Tomato_late_blight',
    plant_type: 'Tomato',
    conditions: {
      dominant_colors: ['brown', 'black'],
      has_spots: true,
      has_wilting: true
    },
    confidence_base: 88,
    symptoms: 'Water-soaked spots that turn brown and black',
    severity: 'Critical',
    recommendations: [
      'Remove infected plants immediately',
      'Apply copper-based fungicide preventively',
      'Avoid overhead watering'
    ]
  },
  {
    disease: 'Potato_early_blight',
    plant_type: 'Potato',
    conditions: {
      dominant_colors: ['brown', 'yellow'],
      has_spots: true,
      has_discoloration: true
    },
    confidence_base: 79,
    symptoms: 'Brown spots with target-like appearance',
    severity: 'Medium',
    recommendations: [
      'Apply preventive fungicide sprays',
      'Remove infected foliage',
      'Rotate crops to break disease cycle'
    ]
  },
  {
    disease: 'Grape_black_rot',
    plant_type: 'Grape',
    conditions: {
      dominant_colors: ['black', 'brown'],
      has_spots: true,
      has_discoloration: true
    },
    confidence_base: 76,
    symptoms: 'Black, circular spots on leaves and fruit',
    severity: 'High',
    recommendations: [
      'Remove infected berries and leaves',
      'Apply fungicide during growing season',
      'Ensure good air circulation'
    ]
  },
  {
    disease: 'Corn_northern_leaf_blight',
    plant_type: 'Corn',
    conditions: {
      dominant_colors: ['brown', 'gray'],
      has_spots: false,
      has_discoloration: true
    },
    confidence_base: 81,
    symptoms: 'Long, elliptical lesions on leaves',
    severity: 'Medium',
    recommendations: [
      'Plant resistant varieties',
      'Apply fungicide if severe',
      'Practice crop rotation'
    ]
  },
  {
    disease: 'Pepper_bacterial_spot',
    plant_type: 'Pepper',
    conditions: {
      dominant_colors: ['brown', 'yellow'],
      has_spots: true,
      has_discoloration: true
    },
    confidence_base: 77,
    symptoms: 'Small, dark spots with yellow halos',
    severity: 'Medium',
    recommendations: [
      'Use copper-based bactericides',
      'Avoid overhead irrigation',
      'Remove infected plant debris'
    ]
  }
];

// Main classification function
export function classifyPlantDisease(imageBase64: string, plantType?: string): ImageAnalysis {
  // Extract visual features from image
  const features = analyzeImageFeatures(imageBase64);
  
  // Score each disease pattern against the features
  const scores = diseasePatterns.map(pattern => {
    let score = 0;
    
    // Plant type bonus
    if (plantType && pattern.plant_type.toLowerCase() === plantType.toLowerCase()) {
      score += 20;
    }
    
    // Color matching
    const colorMatches = pattern.conditions.dominant_colors.filter(color => 
      features.dominant_colors.includes(color)
    ).length;
    score += (colorMatches / pattern.conditions.dominant_colors.length) * 30;
    
    // Feature matching
    if (pattern.conditions.has_spots === features.has_spots) score += 25;
    if (pattern.conditions.has_discoloration === features.has_discoloration) score += 15;
    if (pattern.conditions.has_wilting !== undefined && 
        pattern.conditions.has_wilting === features.has_wilting) score += 10;
    
    // Add some randomness for variety
    score += Math.random() * 10;
    
    return {
      ...pattern,
      final_score: Math.min(100, score),
      confidence: Math.min(95, Math.max(45, pattern.confidence_base + (score - 50)))
    };
  });
  
  // Get the best match
  const bestMatch = scores.reduce((best, current) => 
    current.final_score > best.final_score ? current : best
  );
  
  // If no plant type specified, try to infer from best match
  const detectedPlantType = plantType || bestMatch.plant_type;
  
  return {
    disease_name: bestMatch.disease,
    confidence: Math.round(bestMatch.confidence),
    plant_type: detectedPlantType,
    symptoms: bestMatch.symptoms,
    severity: bestMatch.severity,
    recommendations: bestMatch.recommendations
  };
}

// Get disease information for a given disease name
export function getDiseaseInfo(diseaseName: string) {
  const diseaseMap: Record<string, any> = {
    'Apple_scab': {
      name: 'Apple_scab',
      common_name: 'Apple Scab',
      description: 'A fungal disease that affects apple trees, causing dark, scabby lesions on leaves, fruit, and sometimes twigs.',
      crop_type: 'Apple',
      severity_level: 'Medium'
    },
    'Apple_black_rot': {
      name: 'Apple_black_rot',
      common_name: 'Apple Black Rot',
      description: 'A serious fungal disease that causes black, circular spots on apple fruit and leaves.',
      crop_type: 'Apple',
      severity_level: 'High'
    },
    'Tomato_early_blight': {
      name: 'Tomato_early_blight',
      common_name: 'Tomato Early Blight',
      description: 'A common fungal disease affecting tomatoes, characterized by brown spots with concentric rings.',
      crop_type: 'Tomato',
      severity_level: 'Medium'
    },
    'Tomato_late_blight': {
      name: 'Tomato_late_blight',
      common_name: 'Tomato Late Blight',
      description: 'A devastating disease that can quickly destroy entire tomato crops if not managed properly.',
      crop_type: 'Tomato',
      severity_level: 'Critical'
    }
  };
  
  return diseaseMap[diseaseName] || null;
}

// Get treatment guide for a disease
export function getTreatmentGuide(diseaseName: string) {
  const treatmentMap: Record<string, any> = {
    'Apple_scab': {
      disease_name: 'Apple_scab',
      crop_type: 'Apple',
      treatment_steps: `1. Remove and destroy fallen leaves and infected fruit to break disease cycle
2. Apply dormant copper spray before bud break to kill overwintering spores
3. Begin preventive fungicide applications at green tip stage
4. Continue regular sprays every 7-14 days through growing season
5. Prune trees to improve air circulation and reduce humidity
6. Plant resistant varieties for long-term control
7. Use beneficial bacteria sprays as biological control
8. Apply neem oil as organic alternative
9. Monitor weather and increase spray frequency during wet periods`,
      materials_needed: 'Copper fungicide, neem oil, beneficial bacteria products, pruning tools, rake, spray equipment, protective gear',
      dosage_instructions: 'Copper: 2-3 tbsp/gallon; Neem oil: 1-2 tbsp/gallon + soap drop; Beneficial bacteria: 1-2 tsp/gallon',
      safety_notes: 'Wear protective equipment. Do not spray during bloom. Apply neem oil in cool temperatures. Test small areas first.'
    },
    'Tomato_early_blight': {
      disease_name: 'Tomato_early_blight',
      crop_type: 'Tomato',
      treatment_steps: `1. Remove affected lower leaves immediately at first symptoms
2. Apply organic mulch to prevent soil splash onto leaves
3. Install support stakes or cages for better air circulation
4. Apply copper-based fungicide or beneficial bacteria every 7-10 days
5. Practice crop rotation - no tomatoes in same spot for 3-4 years
6. Use drip irrigation to keep foliage dry
7. Apply neem oil as organic treatment option
8. Create physical barriers with row covers during high-risk periods
9. Make compost tea for natural disease suppression`,
      materials_needed: 'Copper fungicide, neem oil, organic mulch, tomato stakes/cages, drip irrigation, row covers, compost',
      dosage_instructions: 'Copper: 1-2 tbsp/gallon; Neem oil: 1-2 tbsp/gallon + soap; Beneficial bacteria: 1-2 tsp/gallon; Mulch: 2-3 inches thick',
      safety_notes: 'Apply treatments in calm weather. Water at soil level only. Disinfect tools between plants. Use organic options near harvest.'
    },
    'Tomato_late_blight': {
      disease_name: 'Tomato_late_blight',
      crop_type: 'Tomato',
      treatment_steps: `1. EMERGENCY: Remove and destroy infected plants immediately
2. Apply systemic fungicide at first sign of outbreak
3. Increase air circulation by spacing plants properly
4. Stop overhead watering completely - use drip irrigation only
5. Apply preventive copper sprays to healthy nearby plants
6. Monitor weather for cool, wet conditions that favor disease
7. Harvest green tomatoes early if disease is spreading
8. Clean up all plant debris at end of season`,
      materials_needed: 'Systemic fungicide (chlorothalonil or metalaxyl), copper fungicide, drip irrigation, disposal bags',
      dosage_instructions: 'Emergency fungicide: Follow label exactly. Copper preventive: 2-3 tbsp/gallon every 5-7 days',
      safety_notes: 'This is a critical emergency. Act fast. Wear full protection. Do not compost infected material. Burn or deep bury debris.'
    },
    'Potato_early_blight': {
      disease_name: 'Potato_early_blight',
      crop_type: 'Potato',
      treatment_steps: `1. Remove infected lower leaves showing brown spots with rings
2. Apply preventive fungicide sprays starting early in season
3. Hill soil around plants to protect tubers from spore contact
4. Rotate crops - no potatoes/tomatoes in same area for 3 years
5. Ensure good drainage to reduce soil moisture
6. Use certified disease-free seed potatoes
7. Apply organic compost to improve soil health
8. Harvest tubers in dry weather when possible`,
      materials_needed: 'Copper or chlorothalonil fungicide, certified seed potatoes, organic compost, hilling tools',
      dosage_instructions: 'Preventive fungicide: 1-2 tbsp/gallon every 7-14 days. Hill soil 4-6 inches around plants',
      safety_notes: 'Start prevention early before symptoms appear. Handle tubers gently to avoid wounds. Store harvested potatoes in cool, dry conditions.'
    }
  };
  
  return treatmentMap[diseaseName] || null;
}
