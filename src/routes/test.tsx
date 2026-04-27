import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useChat, fetchServerSentEvents } from '@tanstack/ai-react'

export const Route = createFileRoute('/test')({
  component: ChatDashboard,
})

function RouteComponent() {
  return <div>Hello "/test"!</div>
}


function ChatDashboard() {
  // 1. Kelola state input secara manual
  const [input, setInput] = useState('')

  // 2. Gunakan 'connection' dan 'sendMessage' bawaan TanStack
  const { messages, sendMessage, isLoading } = useChat({
    connection: fetchServerSentEvents('/api/chat'),
  })

  // 3. Buat handler untuk form submit
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    sendMessage(input) // Kirim pesan ke backend
    setInput('')       // Kosongkan kolom teks
  }

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto p-4">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((m) => {
          console.log("Isi pesan dari backend:", m);
          return (
            <div key={m.id} className={`p-3 rounded-lg ${m.role === 'user' ? 'bg-blue-100 text-right' : 'bg-gray-100 text-left'}`}>
              <span className="font-semibold block mb-1 text-sm text-gray-500">
                {m.role === 'user' ? 'Anda' : 'AI'}
              </span>

              {m.parts.map((part, index) => {
                if (part.type === 'text') {
                  return <span key={index}>{part.content}</span>
                }

                if (part.type === 'thinking') {
                  return (
                    <span key={index} className="italic text-xs text-gray-400 block mb-1">
                      💭 Sedang berpikir: {part.content}
                    </span>
                  )
                }

                if (part.type === 'tool-call') {
                  return (
                    <span key={index} className="text-xs text-blue-500 bg-blue-50 p-1 rounded">
                      🛠️ Menjalankan fungsi...
                    </span>
                  )
                }

                return null;
              })}
            </div>
          )
        })}
        {isLoading && <div className="text-gray-400 text-sm">AI sedang mengetik...</div>}
      </div>

      {/* Sesuaikan pemanggilan onSubmit dan onChange */}
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanyakan jadwal kegiatan hari ini..."
          className="flex-1 border p-2 rounded-md"
        />
        <button type="submit" disabled={isLoading} className="bg-blue-600 text-white px-4 py-2 rounded-md disabled:bg-blue-300">
          Kirim
        </button>
      </form>
    </div>
  )
}