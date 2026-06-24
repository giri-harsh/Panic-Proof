import 'dotenv/config';
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post("/api/tasks/prioritize", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const { tasks, profile, mood } = req.body;
      
      const prompt = `
      You are an AI task scheduler.
      Given the following list of pending tasks, the user's primary personality trait, and their CURRENT MOOD,
      analyze the tasks (their titles, estimated times, types) and determine the optimal execution order.
      Return the tasks ordered by priority, and provide a brief explanation for why this ordering is optimal based on the user's personality trait and current mood.
      
      User Primary Trait: ${profile?.primaryType || 'General'}
      User Secondary Trait: ${profile?.secondaryType || 'General'}
      Current Mood: ${mood || 'Not specified'}
      
      Tasks:
      ${JSON.stringify(tasks, null, 2)}
      `;

      let response;
      const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite-preview-02-05"];
      let lastError;

      for (const model of modelsToTry) {
        try {
          response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  orderedTaskIds: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "The IDs of the tasks in the recommended execution order, from first to last."
                  },
                  explanation: {
                    type: Type.STRING,
                    description: "A brief, encouraging explanation of why this schedule fits the user's personality and goals."
                  }
                },
                required: ["orderedTaskIds", "explanation"]
              }
            }
          });
          break; // Break on success
        } catch (e: any) {
          lastError = e;
          console.warn(`Model ${model} failed:`, e.message);
        }
      }

      if (!response) {
        console.warn("All AI models failed to prioritize tasks. Using fallback.");
        return res.json({
          orderedTaskIds: tasks.map((t: any) => t.id),
          explanation: "We couldn't generate a personalized schedule due to high AI demand, so here is your default task order."
        });
      }

      const text = response.text;
      if (text) {
        const data = JSON.parse(text);
        res.json(data);
      } else {
        throw new Error("Empty response from AI");
      }
    } catch (error) {
      console.error("AI Prioritization Error:", error);
      res.status(500).json({ error: "Failed to prioritize tasks" });
    }
  });

  app.post("/api/tasks/predict-deadline-risk", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const { tasks, profile } = req.body;
      
      const prompt = `
      You are an AI assistant. Analyze the user's pending tasks, their estimated times, and deadlines.
      Predict the chances of the user missing their deadlines and provide a short, supportive insight.
      
      User Profile: ${JSON.stringify(profile)}
      Tasks: ${JSON.stringify(tasks, null, 2)}
      `;

      let response;
      const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite-preview-02-05"];
      let lastError;

      for (const model of modelsToTry) {
        try {
          response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  riskLevel: {
                    type: Type.STRING,
                    enum: ["Low", "Medium", "High"],
                    description: "The overall risk of missing deadlines."
                  },
                  insight: {
                    type: Type.STRING,
                    description: "A short, supportive sentence explaining the risk and giving brief advice (max 20 words)."
                  }
                },
                required: ["riskLevel", "insight"]
              }
            }
          });
          break; // Break on success
        } catch (e: any) {
          lastError = e;
          console.warn(`Model ${model} failed:`, e.message);
        }
      }

      if (!response) {
        console.warn("All AI models failed to predict risk. Using fallback.");
        return res.json({
          riskLevel: "Medium",
          insight: "AI demand is high right now, so we cannot accurately predict risk at this moment."
        });
      }

      const text = response.text;
      if (text) {
        const data = JSON.parse(text);
        res.json(data);
      } else {
        throw new Error("Empty response from AI");
      }
    } catch (error) {
      console.error("AI Prediction Error:", error);
      res.status(500).json({ error: "Failed to predict deadline risk" });
    }
  });

  app.post("/api/tasks/breakdown", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const { task } = req.body;
      
      const prompt = `
      You are an AI task break-down assistant.
      Break down the following task into 3-5 manageable, actionable subtasks.
      
      Task Title: ${task.title}
      Task Type: ${task.type}
      Est Time: ${task.estTime} mins
      `;

      let response;
      const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite-preview-02-05"];
      let lastError;

      for (const model of modelsToTry) {
        try {
          response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  subtasks: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING }
                      },
                      required: ["title"]
                    },
                    description: "An array of subtasks, each with a concise title."
                  }
                },
                required: ["subtasks"]
              }
            }
          });
          break; // Break on success
        } catch (e: any) {
          lastError = e;
          console.warn(`Model ${model} failed:`, e.message);
        }
      }

      if (!response) {
        console.warn("All AI models failed to break down task. Using fallback.");
        return res.json({
          subtasks: [
            { title: "Review requirements and context" },
            { title: "Draft initial approach" },
            { title: "Execute the main task" },
            { title: "Review and refine" }
          ]
        });
      }

      const text = response.text;
      if (text) {
        const data = JSON.parse(text);
        res.json(data);
      } else {
        throw new Error("Empty response from AI");
      }
    } catch (error) {
      console.error("AI Breakdown Error:", error);
      res.status(500).json({ error: "Failed to break down task" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
