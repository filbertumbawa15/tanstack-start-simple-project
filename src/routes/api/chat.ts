import { createFileRoute } from '@tanstack/react-router'
import { chat, toServerSentEventsResponse } from '@tanstack/ai'
import { geminiText } from '@tanstack/ai-gemini'
import { api } from 'lib/utils/AxiosInstance'
import { controlKegiatanGridDef } from 'src/lib/ai/kegiatan.ai'

export const Route = createFileRoute('/api/chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = await request.json()

          const result = chat({
            adapter: geminiText('gemini-2.5-pro', {
              // apiKey: process.env.GEMINI_API_KEY,
              apiKey: "AIzaSyCdu2eJ3GcUALX6P7j4BYiiwPXPCMSkR4E",
            }),
            messages: messages,
            // Berikan definisi tool ke AI
            tools: [controlKegiatanGridDef],
          })

          return toServerSentEventsResponse(result)
        } catch (error) {
          console.error(error)
          return new Response(JSON.stringify({ error: 'Gagal' }), { status: 500 })
        }
      },
    },
  },
})