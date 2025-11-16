import express from "express";
import multer from "multer";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
const upload = multer();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Define the model globally
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

/**
 * Utility function to pause execution for a given time.
 * @param {number} ms - The time to sleep in milliseconds.
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Define maximum retry attempts for API calls
const MAX_RETRIES = 5;

app.post("/analyze", upload.single("frame"), async (req, res) => {
  if (!req.file) return res.json({ ok: false, text: "No image received" });

  const base64Image = req.file.buffer.toString("base64");

  const prompt = `
You are a navigation assistant for a blind person.
Look at the image and answer with ONE short guidance sentence.
Mention object + direction (left/right/center) + movement instruction.
Max 12 words.
Example:
"Chair on your left. Move slightly right."
  `;
  
  // The contents array remains constant across retries
  const contents = [
    {
      inlineData: {
        data: base64Image,
        mimeType: "image/jpeg"
      }
    },
    { text: prompt }
  ];

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      // Attempt the API call
      const result = await model.generateContent(contents);

      // Success: break the loop and send the response
      const text = result.response.text().trim();
      return res.json({ ok: true, text });

    } catch (err) {
      const status = err.status || 0;
      
      // Check if it's a recoverable error (429 or 503) and we have retries left
      if ((status === 429 || status === 503) && attempt < MAX_RETRIES - 1) {
        // Implement Exponential Backoff: Base delay * 2^attempt
        // Start with a small base delay (e.g., 500ms)
        const baseDelayMs = 500;
        const delayMs = baseDelayMs * Math.pow(2, attempt);

        console.warn(
          `[API Retry] Attempt ${attempt + 1}/${MAX_RETRIES}. Status ${status} (${err.statusText || 'Unknown'}). Retrying in ${delayMs}ms...`
        );
        
        await sleep(delayMs);
        continue; // Continue to the next loop iteration (retry)

      } else {
        // If it's a non-recoverable error, or max retries are reached, log and send error response.
        console.error(`[API Final Error] Request failed after ${attempt + 1} attempts. Status ${status}.`, err);
        // Provide a clearer error message to the client
        return res.json({ 
          ok: false, 
          text: "Error analyzing image. The service is currently overloaded. Please try again in a few moments." 
        });
      }
    }
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Backend running at http://localhost:${process.env.PORT}`)
);