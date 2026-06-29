// Native fetch is available globally in Node 18+

// Helper to determine which API key to use
function getApiKey(customKey) {
  const key = customKey || process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('API_KEY_MISSING');
  }
  return key;
}

/**
 * Summarizes the video transcript using Gemini 1.5 Flash
 */
async function generateVideoSummary(transcriptSegments, customKey = null) {
  let apiKey;
  try {
    apiKey = getApiKey(customKey);
  } catch (err) {
    return { success: false, error: 'Gemini API Key is not configured. Please add it to your .env file or input it in the Settings panel in the top-right.' };
  }

  // Format the transcript segments with timestamps for the AI
  const formattedTranscript = transcriptSegments
    .map(seg => {
      const minutes = Math.floor(seg.start / 60);
      const seconds = Math.floor(seg.start % 60).toString().padStart(2, '0');
      return `[${minutes}:${seconds}] ${seg.text}`;
    })
    .join('\n');

  const systemInstruction = `You are a professional YouTube video summarizer.
Your goal is to analyze the provided video transcript (which includes timestamps) and produce a highly structured, accurate, and professional summary.
You MUST output a valid JSON object with the exact keys:
1. "executiveSummary": A concise, engaging, and professional 3-4 sentence paragraph that captures the core essence, main message, and value proposition of the video.
2. "keyTakeaways": A list of 4-7 actionable, high-impact key takeaways, lessons, or findings from the video.
3. "chapters": A list of chronological chapters/segments outlining the video's structure. Each chapter must be an object with:
   - "time": The timestamp in MM:SS or HH:MM:SS format (e.g., "01:23" or "1:02:15").
   - "seconds": The integer number of seconds from the start corresponding to this timestamp (e.g., 83 or 3735).
   - "title": A short, descriptive, and compelling title for this chapter (max 6 words).
   - "summary": A 1-2 sentence description of what is covered in this segment.

Do not include any markdown formatting (like \`\`\`json) in your response, just return the raw, unadorned JSON string. Ensure the JSON is valid and can be parsed.`;

  const prompt = `Here is the transcript of the video to summarize:\n\n${formattedTranscript}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        },
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `API error (${response.status})`);
    }

    const data = await response.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!resultText) {
      throw new Error('Received empty response from Gemini API.');
    }

    // Parse the JSON summary
    const summaryData = JSON.parse(resultText.trim());
    return {
      success: true,
      summary: summaryData
    };
  } catch (error) {
    console.error('Gemini API Summarization Error:', error.message);
    return {
      success: false,
      error: `AI Summarization failed: ${error.message}`
    };
  }
}

/**
 * Answers questions about the video based on its transcript
 */
async function answerTranscriptQuestion(transcriptSegments, history, newMessage, customKey = null) {
  let apiKey;
  try {
    apiKey = getApiKey(customKey);
  } catch (err) {
    return { success: false, error: 'Gemini API Key is not configured.' };
  }

  // Format the transcript segments
  const formattedTranscript = transcriptSegments
    .map(seg => {
      const minutes = Math.floor(seg.start / 60);
      const seconds = Math.floor(seg.start % 60).toString().padStart(2, '0');
      return `[${minutes}:${seconds}] ${seg.text}`;
    })
    .join(' ');

  const systemInstruction = `You are a helpful and professional AI assistant. You answer user questions about a YouTube video based ONLY on the provided video transcript.
Use the transcript to answer questions accurately and contextually. 
If the answer is not mentioned in the transcript, state that clearly (do not make up facts outside the transcript).
Keep your answers clear, concise, and formatted nicely in markdown (bullet points, bold text, code blocks if needed).
Always be polite and helpful.`;

  // Build the conversation contents
  const contents = [
    {
      role: 'user',
      parts: [{ text: `Here is the transcript of the video:\n\n${formattedTranscript}\n\nPlease keep this context in mind for our conversation.` }]
    },
    {
      role: 'model',
      parts: [{ text: `I have analyzed the transcript and am ready to answer any questions you have about this video.` }]
    }
  ];

  // Append history
  if (history && Array.isArray(history)) {
    history.forEach(turn => {
      contents.push({
        role: turn.role === 'user' ? 'user' : 'model',
        parts: [{ text: turn.text }]
      });
    });
  }

  // Append the new message
  contents.push({
    role: 'user',
    parts: [{ text: newMessage }]
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        },
        generationConfig: {
          temperature: 0.3
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `API error (${response.status})`);
    }

    const data = await response.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!resultText) {
      throw new Error('Received empty response from Gemini API.');
    }

    return {
      success: true,
      answer: resultText
    };
  } catch (error) {
    console.error('Gemini API Chat Error:', error.message);
    return {
      success: false,
      error: `AI response failed: ${error.message}`
    };
  }
}

module.exports = {
  generateVideoSummary,
  answerTranscriptQuestion
};
