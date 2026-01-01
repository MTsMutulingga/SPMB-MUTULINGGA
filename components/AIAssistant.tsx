
import React, { useState } from 'react';
import { extractFormFromText } from '../services/geminiService';

interface AIAssistantProps {
  onDataExtracted: (data: any) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onDataExtracted }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleMagicFill = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await extractFormFromText(input);
    if (result) {
      onDataExtracted(result);
      setInput('');
    }
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-red-50 to-blue-50 p-4 rounded-xl border border-red-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-400/10 rounded-full -mr-8 -mt-8"></div>
      
      <div className="flex items-center gap-2 mb-3 relative z-10">
        <svg className="w-5 h-5 text-[#800000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <h3 className="font-semibold text-[#800000]">Asisten AI Pintar</h3>
      </div>
      <p className="text-xs text-slate-600 mb-3 relative z-10">Tempelkan teks biodata untuk mengisi formulir secara otomatis.</p>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Contoh: Nama saya Budi Santoso, NIK 3201... lahir di Jakarta 12 Mei 2005..."
        className="w-full text-sm rounded-lg border-red-200 focus:ring-red-500 focus:border-[#800000] p-3 bg-white/80 relative z-10"
        rows={4}
      />
      <button
        onClick={handleMagicFill}
        disabled={loading || !input.trim()}
        className="mt-3 w-full bg-[#800000] text-white py-2.5 px-4 rounded-lg text-sm font-bold hover:bg-red-900 transition disabled:opacity-50 flex justify-center items-center gap-2 relative z-10 shadow-md"
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <>Isi Otomatis Sekarang</>
        )}
      </button>
    </div>
  );
};
