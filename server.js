import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
app.use(express.static("."));
app.post("/ask", async (req, res) => {
  const question = req.body.question || "";
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {"Content-Type": "application/json","Authorization": `Bearer ${process.env.OPENAI_API_KEY}`},
      body: JSON.stringify({
        model: "gpt-5",
        messages: [
          { role: "system", content: "你是一位博学的中医顾问，请用专业而温和的口吻回答用户问题，融合阴阳、五行、脏腑与现代医学解释。" },
          { role: "user", content: question }
        ]
      })
    });
    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content || "抱歉，我暂时无法回答这个问题。";
    res.json({ answer });
  } catch (err) {
    console.error(err);
    res.json({ answer: "服务器连接出错，请稍后再试。" });
  }
});
app.listen(3000, () => console.log("🌿 本草之苑 AI 服务已启动：http://localhost:3000"));
