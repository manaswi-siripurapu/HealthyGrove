import z from "zod";

// Plant Disease Detection Types
export const PlantDiseaseSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  common_name: z.string().nullable(),
  crop_type: z.string().nullable(),
  severity_level: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const DiagnosisSchema = z.object({
  id: z.number(),
  image_url: z.string(),
  predicted_disease: z.string(),
  confidence: z.number(),
  plant_type: z.string().nullable(),
  user_location: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  is_confirmed: z.boolean().default(false),
  created_at: z.string(),
  updated_at: z.string(),
});

export const TreatmentGuideSchema = z.object({
  id: z.number(),
  disease_name: z.string(),
  crop_type: z.string().nullable(),
  treatment_steps: z.string(),
  materials_needed: z.string().nullable(),
  dosage_instructions: z.string().nullable(),
  safety_notes: z.string().nullable(),
  language_code: z.string().default('en'),
  created_at: z.string(),
  updated_at: z.string(),
});

export const FeedbackSchema = z.object({
  id: z.number(),
  diagnosis_id: z.number(),
  is_helpful: z.boolean().nullable(),
  effectiveness_rating: z.number().nullable(),
  comments: z.string().nullable(),
  follow_up_image_url: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

// API Request/Response Schemas
export const DiagnosisRequestSchema = z.object({
  image: z.string(), // base64 encoded image
  plant_type: z.string().optional(),
  location: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const DiagnosisResponseSchema = z.object({
  diagnosis_id: z.number(),
  predicted_disease: z.string(),
  confidence: z.number(),
  plant_type: z.string().optional(),
  symptoms: z.string().optional(),
  severity: z.string().optional(),
  disease_info: PlantDiseaseSchema.optional(),
  treatment_guide: TreatmentGuideSchema.optional(),
  recommendations: z.array(z.string()).optional(),
});

export const FeedbackRequestSchema = z.object({
  diagnosis_id: z.number(),
  is_helpful: z.boolean().optional(),
  effectiveness_rating: z.number().min(1).max(5).optional(),
  comments: z.string().optional(),
  follow_up_image: z.string().optional(), // base64 encoded
});

// Type exports
export type PlantDisease = z.infer<typeof PlantDiseaseSchema>;
export type Diagnosis = z.infer<typeof DiagnosisSchema>;
export type TreatmentGuide = z.infer<typeof TreatmentGuideSchema>;
export type Feedback = z.infer<typeof FeedbackSchema>;
export type DiagnosisRequest = z.infer<typeof DiagnosisRequestSchema>;
export type DiagnosisResponse = z.infer<typeof DiagnosisResponseSchema>;
export type FeedbackRequest = z.infer<typeof FeedbackRequestSchema>;
