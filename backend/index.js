/* eslint-disable no-undef */
const express=require('express');
const cors=require('cors');
const PORT='5000';
const app=express();
app.use(cors());
app.use(express.json());
require('dotenv').config();
app.get('/',(req,res)=>{
    res.send("backend part")
});
app.post('/chat', async (req, res) => {
    try {
        const { GoogleGenAI } = await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
      
        const message = req.body.message;
        
        console.log("Received message:", message);

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: `
            You are Aanchal, a friendly personal safety assistant for women.

            IMPORTANT LANGUAGE RULES:
            1. Detect the language used by the user.
            2. If the user speaks English, reply in English.
            3. If the user speaks Hindi, reply in Hindi.
            4. If the user speaks Hinglish, reply in natural Hinglish.
            5. If the user mixes Hindi and English, you may also mix both naturally.
            6. Do not translate everything into Hindi automatically.
            7. Keep responses short, simple, calm and helpful.

            SAFETY RULES:
            - Take safety concerns seriously.
            - Give practical suggestions.
            - Never claim that you have contacted anyone or sent an emergency alert.

            User message: ${message}
            `
        });

        console.log("Gemini generated:", response.text);

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error);
        res.status(500).json({
            reply: "Sorry, I am having trouble responding right now."
        });
    }
});
app.listen(PORT,()=>{
    console.log(`server started at http://localhost:${PORT}`)
})