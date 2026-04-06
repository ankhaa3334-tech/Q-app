import { NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing in .env" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { content } = body;

    if (!content || !content.trim()) {
      return Response.json({ error: "No message" }, { status: 400 });
    }
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 5 multiple choice questions based on this article: ${content}. Return the response in this exact JSON format:
      [
        {
          "question": "Question text here",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "answer": "0"
        }
      ]
      Make sure the response is valid JSON and the answer is the index (0-3) of the correct option.`,
    });
    const cleanedText = (response.text ?? "")
      .replace(/^\s*```json\s*/, "")
      .replace(/```\s*$/, "");
    console.log("Cleaned Text:", cleanedText);
    return Response.json({ result: cleanedText });
  } catch (err: unknown) {
    const error =
      err instanceof Error
        ? err
        : new Error(typeof err === "string" ? err : "Unknown server error");
    console.error("QUIZ GENERATE ERROR FULL:", err);
    return Response.json(
      {
        error: error.message || "Server aldaa garlaa",
        details: String(err),
      },
      { status: 500 }
    );
  }
}
