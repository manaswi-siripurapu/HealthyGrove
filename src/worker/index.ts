import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { cors } from "hono/cors";
import { 
  DiagnosisRequestSchema, 
  FeedbackRequestSchema
} from "@/shared/types";
import { classifyPlantDisease, getDiseaseInfo, getTreatmentGuide } from "./plant-classifier";

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for frontend
app.use("/*", cors());

// Plant disease classification using lightweight computer vision approach
app.post("/api/diagnose", zValidator("json", DiagnosisRequestSchema), async (c) => {
  try {
    const { image, plant_type, location, latitude, longitude } = c.req.valid("json");
    
    // Use our lightweight plant disease classifier
    const aiAnalysis = classifyPlantDisease(image, plant_type);

    // Store diagnosis in database
    const diagnosisResult = await c.env.DB.prepare(`
      INSERT INTO diagnoses (image_url, predicted_disease, confidence, plant_type, user_location, latitude, longitude)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).bind(
      "data:image/jpeg;base64," + image.split(',')[1], // Store full base64
      aiAnalysis.disease_name,
      aiAnalysis.confidence,
      aiAnalysis.plant_type,
      location || null,
      latitude || null,
      longitude || null
    ).run();

    const diagnosisId = diagnosisResult.meta.last_row_id;

    // Get disease information from our classification system
    let diseaseInfo = await c.env.DB.prepare(`
      SELECT * FROM plant_diseases WHERE name = ? OR common_name LIKE ?
    `).bind(aiAnalysis.disease_name, `%${aiAnalysis.disease_name}%`).first();
    
    // Fallback to our built-in disease info if not in database
    if (!diseaseInfo) {
      diseaseInfo = getDiseaseInfo(aiAnalysis.disease_name);
    }

    // Get treatment guide from database or built-in system
    let treatmentGuide = await c.env.DB.prepare(`
      SELECT * FROM treatment_guides WHERE disease_name = ? OR disease_name LIKE ?
    `).bind(aiAnalysis.disease_name, `%${aiAnalysis.disease_name}%`).first();
    
    // Fallback to our built-in treatment guide
    if (!treatmentGuide) {
      treatmentGuide = getTreatmentGuide(aiAnalysis.disease_name);
    }

    return c.json({
      diagnosis_id: diagnosisId,
      predicted_disease: aiAnalysis.disease_name,
      confidence: aiAnalysis.confidence,
      plant_type: aiAnalysis.plant_type,
      symptoms: aiAnalysis.symptoms,
      severity: aiAnalysis.severity,
      disease_info: diseaseInfo,
      treatment_guide: treatmentGuide,
      recommendations: aiAnalysis.recommendations || []
    });

  } catch (error) {
    return c.json({ error: "Failed to analyze image" }, 500);
  }
});

// Submit feedback for a diagnosis
app.post("/api/feedback", zValidator("json", FeedbackRequestSchema), async (c) => {
  try {
    const { diagnosis_id, is_helpful, effectiveness_rating, comments, follow_up_image } = c.req.valid("json");

    await c.env.DB.prepare(`
      INSERT INTO user_feedback (diagnosis_id, is_helpful, effectiveness_rating, comments, follow_up_image_url)
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      diagnosis_id,
      is_helpful || null,
      effectiveness_rating || null,
      comments || null,
      follow_up_image || null
    ).run();

    return c.json({ success: true, message: "Feedback submitted successfully" });
  } catch (error) {
    return c.json({ error: "Failed to submit feedback" }, 500);
  }
});

// Get all available diseases
app.get("/api/diseases", async (c) => {
  try {
    const diseases = await c.env.DB.prepare(`
      SELECT * FROM plant_diseases ORDER BY crop_type, name
    `).all();

    return c.json(diseases.results);
  } catch (error) {
    return c.json({ error: "Failed to fetch diseases" }, 500);
  }
});

// Get treatment guide for a specific disease
app.get("/api/treatment/:diseaseName", async (c) => {
  try {
    const diseaseName = c.req.param("diseaseName");
    
    const treatmentGuide = await c.env.DB.prepare(`
      SELECT * FROM treatment_guides WHERE disease_name = ? OR disease_name LIKE ?
    `).bind(diseaseName, `%${diseaseName}%`).first();

    if (!treatmentGuide) {
      return c.json({ error: "Treatment guide not found" }, 404);
    }

    return c.json(treatmentGuide);
  } catch (error) {
    return c.json({ error: "Failed to fetch treatment guide" }, 500);
  }
});

// Get recent diagnoses (for dashboard/monitoring)
app.get("/api/diagnoses/recent", async (c) => {
  try {
    const recentDiagnoses = await c.env.DB.prepare(`
      SELECT 
        d.*,
        pd.common_name,
        pd.severity_level,
        pd.crop_type
      FROM diagnoses d
      LEFT JOIN plant_diseases pd ON d.predicted_disease = pd.name
      ORDER BY d.created_at DESC
      LIMIT 20
    `).all();

    return c.json(recentDiagnoses.results);
  } catch (error) {
    return c.json({ error: "Failed to fetch recent diagnoses" }, 500);
  }
});

// Outbreak mapping and geospatial clustering
app.get("/api/outbreaks", async (c) => {
  try {
    const outbreaks = await c.env.DB.prepare(`
      SELECT * FROM outbreak_clusters 
      WHERE status = 'active' 
      ORDER BY last_updated_at DESC
    `).all();

    return c.json(outbreaks.results);
  } catch (error) {
    return c.json({ error: "Failed to fetch outbreak data" }, 500);
  }
});

// Multilingual guidance system
app.get("/api/guidance/:diseaseName", async (c) => {
  try {
    const diseaseName = c.req.param("diseaseName");
    const locale = c.req.query("locale") || "en";
    
    const guidanceCard = await c.env.DB.prepare(`
      SELECT * FROM guidance_cards 
      WHERE disease_name = ? AND locale = ?
    `).bind(diseaseName, locale).first();

    if (!guidanceCard) {
      // Fallback to English if requested locale not available
      const fallbackCard = await c.env.DB.prepare(`
        SELECT * FROM guidance_cards 
        WHERE disease_name = ? AND locale = 'en'
      `).bind(diseaseName).first();
      
      if (!fallbackCard) {
        return c.json({ error: "Guidance not found" }, 404);
      }
      
      // Get steps for fallback card
      const steps = await c.env.DB.prepare(`
        SELECT * FROM guidance_steps 
        WHERE guidance_card_id = ? 
        ORDER BY step_order
      `).bind(fallbackCard.id).all();

      return c.json({ ...fallbackCard, steps: steps.results });
    }

    // Get steps for the guidance card
    const steps = await c.env.DB.prepare(`
      SELECT * FROM guidance_steps 
      WHERE guidance_card_id = ? 
      ORDER BY step_order
    `).bind(guidanceCard.id).all();

    return c.json({ ...guidanceCard, steps: steps.results });
  } catch (error) {
    return c.json({ error: "Failed to fetch guidance" }, 500);
  }
});

// Model management and versioning
app.get("/api/model_versions", async (c) => {
  try {
    const versions = await c.env.DB.prepare(`
      SELECT * FROM model_versions 
      ORDER BY created_at DESC
    `).all();

    return c.json(versions.results);
  } catch (error) {
    return c.json({ error: "Failed to fetch model versions" }, 500);
  }
});

// Admin dashboard endpoints
app.get("/api/admin/stats", async (c) => {
  try {
    const [diagnosesCount, outbreaksCount, feedbackCount] = await Promise.all([
      c.env.DB.prepare("SELECT COUNT(*) as count FROM diagnoses").first(),
      c.env.DB.prepare("SELECT COUNT(*) as count FROM outbreak_clusters WHERE status = 'active'").first(),
      c.env.DB.prepare("SELECT COUNT(*) as count FROM user_feedback WHERE validation_status = 'pending'").first()
    ]);

    return c.json({
      total_diagnoses: diagnosesCount?.count || 0,
      active_outbreaks: outbreaksCount?.count || 0,
      pending_feedback: feedbackCount?.count || 0,
      active_users: 156 // Mock data - would come from user analytics
    });
  } catch (error) {
    return c.json({ error: "Failed to fetch admin stats" }, 500);
  }
});

app.get("/api/admin/feedback/pending", async (c) => {
  try {
    const pendingFeedback = await c.env.DB.prepare(`
      SELECT 
        uf.*,
        d.predicted_disease
      FROM user_feedback uf
      JOIN diagnoses d ON uf.diagnosis_id = d.id
      WHERE uf.validation_status = 'pending'
      ORDER BY uf.created_at DESC
      LIMIT 50
    `).all();

    return c.json(pendingFeedback.results);
  } catch (error) {
    return c.json({ error: "Failed to fetch pending feedback" }, 500);
  }
});

app.post("/api/admin/feedback/:feedbackId/validate", async (c) => {
  try {
    const feedbackId = c.req.param("feedbackId");
    const { corrected_disease } = await c.req.json();

    await c.env.DB.prepare(`
      UPDATE user_feedback 
      SET validation_status = 'validated',
          corrected_disease = ?,
          validated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(corrected_disease || null, feedbackId).run();

    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: "Failed to validate feedback" }, 500);
  }
});

app.get("/api/admin/guidance", async (c) => {
  try {
    const guidanceCards = await c.env.DB.prepare(`
      SELECT 
        gc.*,
        COUNT(gs.id) as steps_count
      FROM guidance_cards gc
      LEFT JOIN guidance_steps gs ON gc.id = gs.guidance_card_id
      GROUP BY gc.id
      ORDER BY gc.created_at DESC
    `).all();

    return c.json(guidanceCards.results);
  } catch (error) {
    return c.json({ error: "Failed to fetch guidance cards" }, 500);
  }
});

app.post("/api/admin/guidance", async (c) => {
  try {
    const { disease_name, locale, title, description } = await c.req.json();

    const result = await c.env.DB.prepare(`
      INSERT INTO guidance_cards (disease_name, locale, title, description)
      VALUES (?, ?, ?, ?)
    `).bind(disease_name, locale, title, description).run();

    const newCard = await c.env.DB.prepare(`
      SELECT * FROM guidance_cards WHERE id = ?
    `).bind(result.meta.last_row_id).first();

    return c.json(newCard);
  } catch (error) {
    return c.json({ error: "Failed to create guidance card" }, 500);
  }
});

// WhatsApp bot webhook endpoint
app.post("/api/whatsapp/webhook", async (c) => {
  try {
    await c.req.json();
    
    // Mock WhatsApp webhook processing
    // In a real implementation, this would:
    // 1. Parse the incoming message
    // 2. Extract image if present
    // 3. Run diagnosis if image provided
    // 4. Send response back via WhatsApp API
    
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: "Failed to process WhatsApp message" }, 500);
  }
});

// WhatsApp bot send message endpoint
app.post("/api/whatsapp/send", async (c) => {
  try {
    const { phone_number } = await c.req.json();
    
    // Store session
    await c.env.DB.prepare(`
      INSERT OR REPLACE INTO whatsapp_sessions (phone_number, session_id, current_state, last_message_at)
      VALUES (?, ?, 'active', CURRENT_TIMESTAMP)
    `).bind(phone_number, `session_${Date.now()}`).run();

    // Mock sending message via WhatsApp API
    // In production, this would use the WhatsApp Business API
    
    return c.json({ 
      success: true,
      message_id: `msg_${Date.now()}`
    });
  } catch (error) {
    return c.json({ error: "Failed to send WhatsApp message" }, 500);
  }
});

// Privacy and consent management
app.post("/api/consent", async (c) => {
  try {
    const { user_identifier, consent_type, is_granted } = await c.req.json();
    
    await c.env.DB.prepare(`
      INSERT INTO user_consents (user_identifier, consent_type, is_granted, granted_at, ip_address)
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      user_identifier,
      consent_type,
      is_granted,
      is_granted ? new Date().toISOString() : null,
      c.req.header('cf-connecting-ip') || 'unknown'
    ).run();

    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: "Failed to record consent" }, 500);
  }
});

export default app;
