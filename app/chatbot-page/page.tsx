import NNRGChatbot from "@/components/chatbot/nnrg-chatbot"

export default function ChatbotPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">NNRG Chatbot</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="mb-4">
            Welcome to the NNRG Chatbot! This AI assistant can help you with information about NNRG college, including:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Programs and courses offered</li>
            <li>Admission procedures</li>
            <li>Campus facilities</li>
            <li>Faculty information</li>
            <li>Course syllabi (upload PDFs for more detailed information)</li>
          </ul>
          <p className="text-sm text-gray-600 italic">
            The chatbot appears as a floating button in the bottom right corner of the screen. Click it to start
            chatting!
          </p>
        </div>
      </div>
      <NNRGChatbot />
    </div>
  )
}
