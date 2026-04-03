import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config({ path: '.env.local' });

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main() {
    try {
        console.log("Testing Groq...");
        const completion = await groq.chat.completions.create({
            messages: [{ role: "user", content: "Say 'Hello World' as a JSON obj { \"message\": \"...\" }" }],
            model: "llama-3.1-8b-instant",
            temperature: 0.5,
            response_format: { type: "json_object" },
        });

        console.log("Groq Success:", completion.choices[0]?.message?.content);
    } catch (err) {
        console.error("Groq Error:", err.message);
    }
}

main();
