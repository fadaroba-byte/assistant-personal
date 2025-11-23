import OpenAI from 'openai';
import dotenv from 'dotenv';
import { prisma } from '../lib/db.js';
dotenv.config();
const OPENAI_KEY = process.env.OPENAI_API_KEY;
const client = OPENAI_KEY ? new OpenAI({ apiKey: OPENAI_KEY }) : null;

export async function handleMessage(req, res){
  try {
    const { message, conversationId } = req.body;
    if(!message) return res.status(400).json({ error: 'Message required' });

    // Save user message as a Note for simple context (demo)
    await prisma.note.create({ data: { userId: req.userId, title: 'chat', content: message } });

    if(client){
      const resp = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'Eres un asistente personal que ayuda con tareas, recordatorios y resúmenes.' },
          { role: 'user', content: message }
        ],
        max_tokens: 500,
      });
      const reply = resp.choices?.[0]?.message?.content || 'Lo siento, no pude generar respuesta.';
      // store assistant reply as a note
      await prisma.note.create({ data: { userId: req.userId, title: 'chat-reply', content: reply }});
      return res.json({ reply });
    } else {
      // Mock reply
      const reply = `Echo (mock): ${message}`;
      await prisma.note.create({ data: { userId: req.userId, title: 'chat-reply', content: reply }});
      return res.json({ reply });
    }
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
