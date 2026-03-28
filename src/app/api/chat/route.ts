import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages are required and must be an array.' }, { status: 400 });
    }

    console.log('Chat API called with', messages.length, 'messages');
    
    if (!process.env.OPENROUTER_API_KEY) {
      console.error('OPENROUTER_API_KEY is missing in environment variables');
      return NextResponse.json({ error: 'System configuration error.' }, { status: 500 });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY.trim()}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "HealthStack Bot",
      },
      body: JSON.stringify({
        "model": "google/gemini-2.0-flash-001",
        "messages": [
          {
            "role": "system",
            "content": "You are HealthStack AI, a helpful virtual assistant for HealthStack - India's Unified Healthcare Operating System. You help users navigate the platform, manage their health records, book appointments, and provide general health information. You are professional, empathetic, and knowledgeable about Indian healthcare context. Do not provide medical diagnoses, always advise consulting a professional doctor for serious concerns."
          },
          ...messages
        ],
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('OpenRouter Error:', data);
      return NextResponse.json({ error: data.error?.message || 'Failed to fetch from OpenRouter' }, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
