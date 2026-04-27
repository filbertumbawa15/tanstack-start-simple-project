import React, { useState } from 'react';
import { useChat, fetchServerSentEvents } from '@tanstack/ai-react';
import { filterStore } from 'src/lib/store/filterStore';
import { z } from 'zod';
import { controlKegiatanGridDef } from 'src/lib/ai/kegiatan.ai';
import { useQueryClient } from '@tanstack/react-query';

// IMPORT ICON (Sama seperti yang Anda pakai di GridKegiatan)
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';

export default function ChatAssistant() {
    const queryClient = useQueryClient();
    const [input, setInput] = useState('');

    // ✨ STATE UNTUK BUKA/TUTUP WIDGET CHAT
    const [isOpen, setIsOpen] = useState(false);

    const { messages, sendMessage, isLoading, error } = useChat({
        connection: fetchServerSentEvents('/api/chat'),

        tools: [
            controlKegiatanGridDef.client(async (args) => {
                const { search, filters, sort } = args as Record<string, any>;

                console.log("Menerima instruksi AI:", { search, filters, sort });

                // Cukup lemparkan data ke Papan Pengumuman (Store)
                filterStore.setState((state) => ({
                    ...state,
                    onReload: true,
                    aiPayload: { search, filters, sort },
                    tgldari: filters?.tgldari !== undefined ? filters.tgldari : state.tgldari,
                    tglsampai: filters?.tglsampai !== undefined ? filters.tglsampai : state.tglsampai,
                    search: search !== undefined ? search : state.search,
                }));

                return `Tabel kegiatan berhasil diperbarui.`;
            }),
        ],
    });

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        sendMessage(input);
        setInput('');
    };

    return (
        // BUNGKUS UTAMA: Posisi absolute (fixed) di pojok kanan bawah
        <div className="fixed bottom-6 right-6 z- flex flex-col items-end">

            {/* JIKA ISOPEN TRUE: TAMPILKAN KOTAK CHAT */}
            {isOpen && (
                <div className="w-[320px] h-[450px] mb-4 border rounded-xl flex flex-col bg-white shadow-2xl overflow-hidden transition-all duration-300">

                    {/* HEADER */}
                    <div className="bg-blue-600 text-white p-3 text-sm font-bold flex justify-between items-center shadow-sm z-10">
                        <div className="flex items-center gap-2">
                            <FaRobot className="text-lg" />
                            <span>AI Assistant</span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:text-gray-200 transition-colors p-1"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    {/* ERROR HANDLER DARI KODE ANDA */}
                    {error && (
                        <div className="bg-red-500 text-white text-xs p-2 break-words">
                            🚨 ERROR: {error.message || JSON.stringify(error)}
                        </div>
                    )}

                    {/* AREA PESAN */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm bg-gray-50">
                        {messages.length === 0 && (
                            <div className="text-center text-gray-400 text-xs mt-10">
                                Ketikkan perintah untuk mulai memfilter data...
                            </div>
                        )}
                        {messages.map((m) => (
                            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`inline-block p-2.5 rounded-lg max-w-[85%] ${m.role === 'user' ? 'bg-blue-100 text-blue-900 rounded-tr-none' : 'bg-white border text-gray-700 rounded-tl-none shadow-sm'}`}>
                                    {m.parts.map((p, i) => {
                                        if (p.type === 'text') return <span key={i}>{p.text || p.content}</span>;
                                        if (p.type === 'tool-call') return <span key={i} className="text-blue-600 text-xs font-bold italic">⚙️ Menerapkan filter...</span>;
                                        return null;
                                    })}
                                </div>
                            </div>
                        ))}
                        {isLoading && <div className="text-gray-400 text-xs italic">AI sedang berpikir...</div>}
                    </div>

                    {/* FORM INPUT */}
                    <form onSubmit={onSubmit} className="p-3 border-t bg-white flex gap-2 items-center">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Cari shipper..."
                            className="flex-1 border border-gray-300 p-2 rounded-md text-sm outline-none focus:border-blue-500"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="bg-blue-600 text-white p-2 rounded-md disabled:bg-gray-400 hover:bg-blue-700 transition-colors"
                        >
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>
            )}

            {/* JIKA ISOPEN FALSE: TAMPILKAN TOMBOL FLOATING */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-2xl transition-transform hover:scale-110 flex items-center justify-center"
                    title="Buka AI Assistant"
                >
                    <FaRobot className="text-2xl" />
                </button>
            )}
list status
        </div>
    );
}