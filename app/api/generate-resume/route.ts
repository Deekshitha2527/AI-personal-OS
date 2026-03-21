import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { ENHANCE_EXPERIENCE_PROMPT, ENHANCE_SUMMARY_PROMPT } from "@/lib/prompt-engineering/templates";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { type, data } = body;

        if (!process.env.GROQ_API_KEY) {
            return NextResponse.json(
                { error: "Groq API key is not configured" },
                { status: 500 }
            );
        }

        let prompt = "";

        if (type === "experience") {
            prompt = ENHANCE_EXPERIENCE_PROMPT
                .replace("{company}", data.company || "Unknown Company")
                .replace("{position}", data.position || "Unknown Position")
                .replace("{description}", data.description || "");
        } else if (type === "summary") {
            prompt = ENHANCE_SUMMARY_PROMPT
                .replace("{name}", data.name || "A professional")
                .replace("{roles}", data.roles || "")
                .replace("{skills}", data.skills || "")
                .replace("{summary}", data.summary || "");
        } else {
            return NextResponse.json({ error: "Invalid enhancement type" }, { status: 400 });
        }

        let result;
        let aiProvider = "Groq";

        try {
            const completion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                model: "llama-3.1-8b-instant",
                temperature: 0.5,
                response_format: { type: "json_object" },
            });

            const responseContent = completion.choices[0]?.message?.content;
            if (!responseContent) throw new Error("Empty response from Groq");
            result = JSON.parse(responseContent);
        } catch (groqError: any) {
            console.error("Groq Resume Enhancement Error:", groqError?.message);

            if (process.env.OPENROUTER_API_KEY && !process.env.OPENROUTER_API_KEY.includes("_HERE")) {
                console.log("Falling back to OpenRouter for resume enhancement...");
                aiProvider = "OpenRouter";

                // Refined OpenRouter fallback list
                const models = [
                    "google/gemini-2.0-flash-001:free",
                    "meta-llama/llama-3.3-70b-instruct:free",
                    "google/gemini-2.5-pro-exp-03-25:free",
                    "meta-llama/llama-4-scout:free",
                    "mistralai/mistral-small-3.1-24b-instruct:free",
                    "openrouter/free"
                ];

                let orSuccess = false;
                let lastOrErr = "";

                for (const model of models) {
                    try {
                        const orResp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                            method: "POST",
                            headers: {
                                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                                "Content-Type": "application/json",
                                "HTTP-Referer": "http://localhost:3000",
                                "X-Title": "AI Resume Builder"
                            },
                            body: JSON.stringify({
                                model: model,
                                messages: [{ role: "user", content: prompt + "\n\nCRITICAL: Respond ONLY with a valid JSON object. No other text." }],
                            })
                        });

                        if (orResp.ok) {
                            const orData = await orResp.json();
                            let content = orData.choices[0]?.message?.content;
                            if (content) {
                                // Robust JSON extraction
                                const firstBrace = content.indexOf('{');
                                const lastBrace = content.lastIndexOf('}');
                                if (firstBrace !== -1 && lastBrace !== -1) {
                                    content = content.substring(firstBrace, lastBrace + 1);
                                }
                                result = JSON.parse(content);
                                orSuccess = true;
                                break;
                            }
                        } else {
                            lastOrErr = await orResp.text();
                        }
                    } catch (e: any) {
                        lastOrErr = e.message;
                    }
                }

                if (!orSuccess) {
                    throw new Error(`AI Providers failed. Groq: ${groqError.message}, OpenRouter: ${lastOrErr}`);
                }
            } else {
                throw groqError;
            }
        }

        return NextResponse.json({ result });

    } catch (error: unknown) {
        console.error("AI Generation Edit:", error);
        const msg = error instanceof Error ? error.message : "Failed to process request";
        return NextResponse.json(
            { error: msg },
            { status: 500 }
        );
    }
}
