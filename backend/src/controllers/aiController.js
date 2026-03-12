import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getAISuggestions = async (req, res) => {
  try {
    const { context, type } = req.body;
    
    let prompt = "";
    if (type === 'summary') {
      prompt = `Summarize the following memo content concisely:\n\n${context}`;
    } else if (type === 'tone') {
      prompt = `Analyze the tone of the following memo and provide suggestions for improvement:\n\n${context}`;
    } else {
      prompt = `Provide helpful suggestions for the following memo context:\n\n${context}`;
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a professional administrative assistant for LASUSTECH (Lagos State University of Science and Technology). You help with memo writing, summarization, and tone analysis."
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    res.json({
      suggestion: completion.choices[0]?.message?.content || "No suggestion generated.",
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error("Groq Suggestion Error:", err.message);
    res.status(500).send('AI Service Error');
  }
};

export const chatWithAssistant = async (req, res) => {
  try {
    const { message } = req.body;
    
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are the MemoFlow AI Assistant for LASUSTECH. You are helpful, professional, and knowledgeable about university administration and memo management. Keep responses concise and practical."
        },
        {
          role: "user",
          content: message,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    res.json({
      reply: completion.choices[0]?.message?.content || "I'm sorry, I couldn't process that request.",
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error("Groq Chat Error:", err.message);
    res.status(500).send('AI Service Error');
  }
};
