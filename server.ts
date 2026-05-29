import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY environment variable is missing. Please add it via the Settings > Secrets menu in AI Studio.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Global error handler utility for API routes
function handleRouteError(res: express.Response, error: any, context: string) {
  console.error(`Error in ${context}:`, error);
  res.status(500).json({
    error: error instanceof Error ? error.message : String(error),
    message: `Failed to complete AI request during ${context}.`
  });
}

// -------------------------------------------------------------
// AI API ENDPOINTS
// -------------------------------------------------------------

/**
 * 1. AI Summary Generator
 * Generates a polished, professional resume summary based on personal details, key skills, and target role.
 */
app.post("/api/ai/summary", async (req, res) => {
  try {
    const { name, title, skills, targetIndustry, experienceBrief } = req.body;
    const ai = getGeminiClient();

    const filesBrief = `
      Name: ${name || "Applicant"}
      Target Title: ${title || "Software Engineer"}
      Core Skills: ${Array.isArray(skills) ? skills.join(", ") : String(skills || "")}
      Target Sector/Industry: ${targetIndustry || "Technology"}
      Experience Overview: ${experienceBrief || "Vast engineering background"}
    `;

    const prompt = `
      You are an expert executive resume writer. Generate a premium, highly impactful professional summary (3-4 sentences, approximately 80-100 words) for a resume based on the following candidate profile:
      ${filesBrief}

      Ensure the summary matches a high-end SaaS product recruiter's standard: 
      - Highly articulate, metrics-driven, and active.
      - Start with a strong action verb or descriptor (e.g., "Accomplished", "Innovator", "Pioneering").
      - Highlight candidate strengths and target industry.
      - Do NOT use fluff. Write only the plain summary paragraph. Do not include titles, labels, or extra sentences.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text?.trim() });
  } catch (error) {
    handleRouteError(res, error, "generating summary");
  }
});

/**
 * 2. AI Work Experience Bullet-Point Rewriter
 * Refines raw, simple descriptions into high-contrast accomplishments with metrics.
 */
app.post("/api/ai/rewrite-experience", async (req, res) => {
  try {
    const { role, company, rawText } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are an elite career development advisor. Rewrite the following resume work experience bullet-point or description to make it highly professional, metric-focused, and ATS-optimized:
      
      Current Role: ${role || "Engineer"}
      Company: ${company || "Enterprise Corp"}
      Raw Description: "${rawText}"

      Requirements:
      1. Structure using the STAR method: Situation, Task, Action, Result.
      2. Start each bullet point with a powerful, active action verb (e.g., "Orchestrated", "Spearheaded", "Engineered", "Optimized", "Designed").
      3. Insert realistic placeholder metrics (e.g., "yielding a 34% reduction in load times", "boosting team velocity by 18%", "driving $200K in annual savings") if raw numbers aren't provided.
      4. Output THREE distinct, bulleted variations of the rewritten accomplishments so the user can choose. 
      5. Format strictly. Write only the bullet points prefixing with "-" or "*" without additional conversational text.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text?.trim() });
  } catch (error) {
    handleRouteError(res, error, "rewriting experience bullet-points");
  }
});

/**
 * 3. AI Job Tailoring (ATS Alignment Engine)
 * Suggests resume improvements, summary adjustments, and key missing skills based on a target job description.
 */
app.post("/api/ai/tailor-resume", async (req, res) => {
  try {
    const { resumeData, jobDescription } = req.body;
    if (!resumeData || !jobDescription) {
      res.status(400).json({ error: "Missing resumeData or jobDescription from request body." });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `
      You are an expert ATS optimization bot. Given the candidate's resume and a target job description, perform deep ATS-alignment checking. Match skills, keyword frequencies, and professional descriptions.

      --- CANDIDATE RESUME ---
      Title: ${resumeData.personalInfo?.title || "Professional"}
      Summary: ${resumeData.summary || ""}
      Skills: ${resumeData.skills?.map((s: any) => s.name).join(", ") || ""}
      Experience Roles: ${resumeData.experience?.map((e: any) => `${e.role} at ${e.company} (${e.description})`).join(" | ") || ""}

      --- TARGET JOB DESCRIPTION ---
      ${jobDescription}

      Refine the resume for this position. Analyze and generate a response in valid JSON format. Provide these fields:
      - "tailoredSummary": A beautifully written, custom executive summary tailored precisely to this job description.
      - "missingKeywords": An array of important technical keywords (at least 4-7) mentioned in the job description that are missing or weak in the candidate's resume.
      - "tailoringTips": An array of actionable bullet points (3-5 items) proposing precise editing actions (e.g., "Highlight Docker on Experience Section").
      
      Respond indexable ONLY in valid JSON. No Markdown formatting backticks (do NOT put \`\`\`json or \`\`\`), just the raw JSON structure.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tailoredSummary: { type: Type.STRING },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            tailoringTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["tailoredSummary", "missingKeywords", "tailoringTips"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error) {
    handleRouteError(res, error, "tailoring resume to job description");
  }
});

/**
 * 4. ATS Score Checker (Resume Audit Engine)
 * Scans the candidate resume data, outputs an overall score, highlights structural gaps, and recommends precise keywords.
 */
app.post("/api/ai/ats-score", async (req, res) => {
  try {
    const { resumeData, targetRole } = req.body;
    if (!resumeData) {
      res.status(400).json({ error: "Missing resumeData from request body." });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `
      You are an ATS Parser and Resume Evaluator. Audit the following resume data. Identify layout clarity, language density, missing metrics, and relevant keyword groups for the target role "${targetRole || resumeData.personalInfo?.title || "Software Engineer"}".

      --- RESUME DETAILS ---
      Name: ${resumeData.personalInfo?.fullName || "Applicant"}
      Title: ${resumeData.personalInfo?.title || "Professional"}
      Summary: ${resumeData.summary || ""}
      Skills List: ${resumeData.skills?.map((s: any) => `${s.name} (${s.level || "Expert"})`).join(", ") || ""}
      Work Experience: ${resumeData.experience?.map((e: any) => `${e.role} at ${e.company}: ${e.description}`).join("\n") || "None"}
      Project Projects: ${resumeData.projects?.map((p: any) => `${p.name} - ${p.description}`).join("\n") || "" }
      Certifications: ${resumeData.certifications?.map((c: any) => c.name).join(", ") || ""}

      Analyze this data against industry standard ATS parsers. Format the response strictly in valid JSON with these fields:
      - "score": A calculated overall integer score from 20 to 100 based on completeness, action verbs, skills, and metrics.
      - "strengths": An array of 3 key strengths observed (e.g. "Excellent summary with actionable verbs").
      - "improvements": An array of 3-4 specific, actionable improvements (e.g. "Add specific metrics in your role at Cognitive Labs AI", "Ensure skills level tags are filled").
      - "keywordSuggestions": An array of 5 crucial keywords or skills that recruiters look for in this role which could be highlighted more.

      Provide ONLY the raw JSON format on stdout, no Markdown prefix backticks (do NOT wrap with \`\`\`json).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            improvements: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            keywordSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["score", "strengths", "improvements", "keywordSuggestions"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error) {
    handleRouteError(res, error, "calculating ATS audit score");
  }
});

/**
 * 5. Cover Letter Generator
 * Crafts a highly compelling, beautifully formatted, tailored cover letter.
 */
app.post("/api/ai/cover-letter", async (req, res) => {
  try {
    const { personalInfo, jobTitle, companyName, jobDescription, keySkills } = req.body;
    const ai = getGeminiClient();

    const infoString = `
      Applicant: ${personalInfo?.fullName || "Alex"} (${personalInfo?.title || "Professional"})
      Email: ${personalInfo?.email || "email"} | Phone: ${personalInfo?.phone || "phone"}
      Target Role: ${jobTitle || "Engineer"} at ${companyName || "Future SaaS Corp"}
      Core Skills: ${keySkills || "TypeScript, Full Stack Architecture"}
      Job Description: ${jobDescription || "Seeking expert driver to execute scaling benchmarks"}
    `;

    const prompt = `
      You are an elite career consultation writer. Craft a gorgeous, highly persuasive, formal cover letter tailored for the target role:
      ${infoString}

      Ensure it adheres to the highest design and structural standards:
      - Precise contact headers.
      - Hook paragraph introducing eagerness for the role and company.
      - Middle paragraph matching the applicant's experience, skills, and metrics to the key pain points in the target job desc.
      - Powerful concluding paragraph calling to action, formatted in a polite, confident corporate style.
      - Keep the total length around 280-350 words.
      - Output ONLY the plain text of the cover letter. Do not add any intros like "Here is your cover letter:". Use natural paragraph linebreaks.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text?.trim() });
  } catch (error) {
    handleRouteError(res, error, "generating cover letter");
  }
});


// -------------------------------------------------------------
// VITE AND STATIC ASSETS SERVING MIDDLEWARE
// -------------------------------------------------------------

async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted.");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files server mounted.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI-Powered Resume Builder server listening on http://0.0.0.0:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Critical: Failed to boot Express + Vite cluster:", err);
});
