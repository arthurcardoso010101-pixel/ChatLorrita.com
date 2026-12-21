import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) return res.status(503).json({ error: "O servidor ainda não foi configurado com a chave da IA." });
    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const contents = messages.slice(-20).map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "").slice(0, 12000) }]
    }));
    if (!contents.length) return res.status(400).json({ error: "Envie uma pergunta." });

    const config = {
      systemInstruction: "Você é o Chat Lorrita, um assistente de IA prestativo, culto e honesto. Responda em português brasileiro quando o usuário escrever em português. Explique assuntos com clareza, dê exemplos quando ajudarem e nunca invente fatos. Se não souber ou se a informação puder estar desatualizada, diga isso."
    };
    if (req.body.webSearch === true) config.tools = [{ googleSearch: {} }];

    const result = await ai.models.generateContent({ model, contents, config });
    const text = result.text || "Não consegui gerar uma resposta.";
    const sources = [];
    const chunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    for (const chunk of chunks) {
      const web = chunk.web;
      if (web?.uri) sources.push({ uri: web.uri, title: web.title || web.uri });
    }
    res.json({ text, sources });
  } catch (error) {
    console.error("Gemini error:", error?.message || error);
    res.status(500).json({ error: "Falha ao consultar a IA. Confira a configuração e tente novamente." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Chat Lorrita disponível na porta ${port}`));
