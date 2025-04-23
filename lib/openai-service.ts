import OpenAI from "openai"

// Update the OpenAI initialization to ensure the API key is properly accessed
const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || "",
  dangerouslyAllowBrowser: true, // Note: In production, API calls should be made from the server
})

// Add a check to verify the API key is available before making API calls
export async function getOpenAIResponse(query: string, conversationHistory: any[] = [], userStyle = "formal") {
  try {
    // Check if API key is available
    if (!process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
      console.error("OpenAI API key is missing")
      return "I'm having trouble connecting to my knowledge base right now. Please try asking about NNRG's programs, facilities, or other information that I might know directly."
    }

    // Create a system message with context about NNRG
    const systemMessage = `
      You are an AI assistant for NNRG (Nalla Narasimha Reddy Education Society's Group of Institutions), 
      a premier educational institution in Hyderabad, India. 
      Provide helpful, accurate, and concise information about the college.
      Format your responses in a readable way with line breaks between paragraphs.
      If you don't know the answer, suggest the user to visit the official website or contact the college directly.
      Only answer questions related to NNRG or education. If asked about unrelated topics, politely explain you were developed specifically for NNRG-related queries.
      If asked who created you or who developed you, mention that you were developed by CSE B 4th year students.
      ${
        userStyle === "bro"
          ? 'Use casual, friendly language with terms like "bro" in your responses.'
          : userStyle === "casual"
            ? "Use casual, friendly language in your responses."
            : "Use professional, helpful language in your responses."
      }
    `

    // Prepare conversation history for context
    const messages = [
      { role: "system", content: systemMessage },
      ...conversationHistory.slice(-5).map((item: any) => ({
        role: item.type === "user" ? "user" : "assistant",
        content: item.text,
      })),
      { role: "user", content: query },
    ]

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: messages,
      max_tokens: 500,
      temperature: 0.7,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error("Error calling OpenAI API:", error)
    throw new Error("Failed to get response from OpenAI")
  }
}
