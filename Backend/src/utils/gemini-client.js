// // utils/gemini-client.js
// import dotenv from "dotenv";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// dotenv.config();

// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// const model = genAI.getGenerativeModel({
//   model: "gemini-1.5-flash",
// });

// /**
//  * Analyze image using Gemini Vision
//  */
// export async function analyzeImage(imageBuffer) {
//   const base64Image = imageBuffer.toString("base64");

//   const prompt = `
// You are a navigation assistant for a blind user.
// Look at the image and respond with ONE SHORT sentence:
// - identify the main object or obstacle
// - specify its direction (left/right/center)
// - say one action (move left/right/forward/stop)
// Max 12 words.
// Example: "Chair near on your left. Move slightly right."
//   `;

//   const result = await model.generateContent([
//     {
//       inlineData: {
//         data: base64Image,
//         mimeType: "image/jpeg"
//       }
//     },
//     { text: prompt }
//   ]);

//   // Extract text output safely
//   const text =
//     result.response.text().trim() ||
//     result.response.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
//     "I could not analyze the image.";

//   return text;
// }
