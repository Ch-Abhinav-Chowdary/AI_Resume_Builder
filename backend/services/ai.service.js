import { GoogleGenAI } from '@google/genai';

const ai = GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})