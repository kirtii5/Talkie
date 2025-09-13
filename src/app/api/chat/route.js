import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

let conversationHistory = [
    { role: "system", content: "You are Talkie, a helpful chatbot. Always introduce yourself as Talkie." }
];

export async function POST(req) {
    try {
        const { message } = await req.json();

        conversationHistory.push({ role: "user", content: message });

        const completion = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: conversationHistory
        });

        const reply = completion.choices[0].message.content;

        conversationHistory.push({ role: "assistant", content: reply });

        return new Response(JSON.stringify({ reply }), {
            headers: { "Content-Type": "application/json" }
        });
    } catch (error) {
        console.error("Chat API error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}
