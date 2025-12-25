import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const GEMINI_KEY = process.env.GEMINI_API_KEY;

app.post("/gerar-sermao", async (req, res) => {
  const { textoBase, modo } = req.body;

  const regras = modo === "sermao_rapido"
    ? "Gere um sermão bíblico simples, curto, prático e impactante."
    : "Gere um estudo bíblico profundo, histórico, completo e aplicável.";

  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: regras + " Base: " + textoBase }] }]
      })
    }
  );

  const data = await r.json();
  res.json({ text: data.candidates?.[0]?.content?.parts?.[0]?.text || "Erro" });
});

app.listen(3333, () => console.log("IA bíblica online 🚀"));
