import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini API Client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      console.warn("⚠️ GEMINI_API_KEY is not defined or is placeholder. Falling back to offline local synthesis core.");
      return null;
    }
    try {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log("✅ GoogleGenAI client successfully initialized server-side.");
    } catch (e) {
      console.error("❌ Failed to initialize GoogleGenAI client:", e);
      return null;
    }
  }
  return aiClient;
}

// 1. API Route: Health check
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "online", 
    timestamp: new Date().toISOString(),
    core: "Aloine_Sovereign_Compute_v4"
  });
});

// 2. API Route: Custom system architect inquiry powered by Gemini AI
app.post("/api/consult", async (req, res) => {
  const { sector, architecture, containment, notes } = req.body;

  // Generate dynamic verified layout check-sum
  const checksum = "SHA256::" + crypto.createHash("sha256")
    .update(`${sector}-${architecture}-${containment}-${Date.now()}`)
    .digest("hex")
    .substring(0, 16)
    .toUpperCase();

  const client = getGeminiClient();

  if (!client) {
    // Elegant high-fidelity fallback response if no key is present
    const mockProposal = `**TECHNICAL SPECIFICATION BLUEPRINT**
    
**CLIENT SECTOR:** ${sector}
**CORE SYSTEM SPECIFICATION:** ${architecture}
**CONTAINMENT VECTOR:** ${containment}
**COMPILED BY:** ALOINE AUTOMATION ADVISER
**INTEGRITY BLOCK:** LOCAL_ENCRYPTED_SIGNATURE

We have formulated a bespoke infrastructure blueprint based on:
"${notes || "Standard high-performance parameters"}"

1. **System Core Architecture**
Deploying an isolated core utilizing the **${architecture}** framework. Compute distribution is loaded directly onto specialized bare-metal containers with dedicated optical fibers. Under default workloads, execution cycles scale symmetrically to withstand sudden transaction waves.

2. **Defense & Isolation Boundary**
Secured under the custom security directive **${containment}**. All network routes implement 256-bit rotating token protocols (FIPS 140-3 compliant). Node coordinates are cloaked from dynamic directory tracking to prevent packet analysis.

3. **Performance Metrics**
- Latency Floor: <2.8ms inside private physical switches
- Secure Token Multiplicity: 32 concurrent mesh keys
- Target Audit Path: Real-time tamper-proof transaction log with zero global exposure

4. **Sovereign Deployment Roadmap**
* Phase 1: Physical dark node setup and hardware token allocation.
* Phase 2: Micro-kernel mounting and Kyber lattice binding checks.
* Phase 3: Dynamic context memory load testing and telemetry signoff.`;

    return res.json({ proposal: mockProposal, checksum });
  }

  try {
    const prompt = `You are the Lead Quantum System Architect and AI Principal Advisory Expert at Aloine Technologies.
    Analyze the following user specifications and compile a highly sophisticated, prestigious, and extremely detailed technical system proposal blueprint.
    
    User Parameters:
    - Client Industry Sector: ${sector}
    - Requested Core Technology Realm: ${architecture}
    - Sovereignty Containment Vector: ${containment}
    - Specific Directives/Notes: "${notes || "Incorporate standard military-grade parameters"}"
    
    Format the proposal with clean, professional sections:
    
    Use the following exact headers (with markdown bold formatting):
    **TECHNICAL SPECIFICATION BLUEPRINT**
    **CORE SYSTEM SPECIFICATION**
    **CONTAINMENT VECTOR**
    
    And detailed paragraphs covering:
    1. **System Core Architecture**: Concrete, rigorous technical details about how we implement this system under the client's sector constraints. Use impressive, precise, realistic engineering terms (e.g. lattice parameters, isolated nodes, low-level micro-kernels, bare-metal container isolation).
    2. **Defense & Isolation Boundary**: How the specified containment level is physically and cryptographically enforced to maintain total privacy.
    3. **Performance Metrics**: Target latency boundaries (e.g. sub-millisecond, <5ms) and operational workloads coefficients.
    4. **Sovereign Deployment Roadmap**: An actionable timeline in bullet points.
    
    Ensure your tone is elite, sophisticated, authoritative, and tailored for high-end corporate heads (such as CTOs and Directors). Keep it structured and exceptionally clean.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the chief sovereign technology consultant for Aloine Technologies, generating elite-tier system architectures with absolute technical precision.",
        temperature: 0.7,
      }
    });

    res.json({ 
      proposal: response.text || "Failed to structure proposal.", 
      checksum 
    });

  } catch (error: any) {
    console.error("Consultation synthesis failure:", error);
    res.status(500).json({ 
      error: "Failed to compile architectural blueprint.",
      details: error.message 
    });
  }
});

// Vite Middleware for Development / Production static server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("🛠️ Vite middleware mounted for development.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("📦 Production static server configured targeting dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
