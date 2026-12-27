import fs from "fs";
import path from "path";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("缺少 GEMINI_API_KEY");
  process.exit(1);
}

const filePath = path.join(process.cwd(), "public/data/vocabulary.json");
const current = JSON.parse(fs.readFileSync(filePath, "utf8"));
const existingWords = current.words.map((w) => w.word.toLowerCase());

const prompt = `你是雅思词汇助教。请生成 5 个适合雅思 7 分以上的实用词汇，且不要包含这些已存在词：${existingWords.join(", ")}。
只输出合法 JSON 数组，格式为：
[{"word":"...","ipa":"...","meaning":"...","example":"..."}]`;

const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

const res = await fetch(url, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: "application/json" }
  })
});

if (!res.ok) {
  const errText = await res.text();
  console.error("Gemini 请求失败：", res.status, errText);
  process.exit(1);
}

const data = await res.json();
const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
const clean = text.replace(/```json|```/g, "").trim();
const newWords = JSON.parse(clean);

const mergedMap = new Map();
for (const item of [...current.words, ...newWords]) {
  mergedMap.set(item.word.toLowerCase(), item);
}

const output = {
  updatedAt: new Date().toISOString().slice(0, 10),
  words: Array.from(mergedMap.values())
};

fs.writeFileSync(filePath, JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(`词库已更新，当前共 ${output.words.length} 个词`);
