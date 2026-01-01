import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const extractFormFromText = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Ekstrak data pendaftaran siswa dari teks bahasa Indonesia ini: "${text}". 
      Tujuan: Mengisi formulir SPMB MTs Muhammadiyah 01 Purbalingga.
      Format hasil: JSON dengan key yang sesuai dengan field aplikasi.
      Ketentuan: Jika data tidak ditemukan, biarkan string kosong.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            namaSiswa: { type: Type.STRING },
            nik: { type: Type.STRING },
            nisn: { type: Type.STRING },
            tempatLahir: { type: Type.STRING },
            tanggalLahir: { type: Type.STRING, description: "Format YYYY-MM-DD" },
            agama: { type: Type.STRING },
            jenisKelamin: { type: Type.STRING, description: "Laki-laki atau Perempuan" },
            alamat: { type: Type.STRING },
            nomorTelepon: { type: Type.STRING },
            namaAyah: { type: Type.STRING },
            nikAyah: { type: Type.STRING },
            namaIbu: { type: Type.STRING },
            nikIbu: { type: Type.STRING },
            namaSekolah: { type: Type.STRING }
          }
        }
      }
    });
    
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return null;
  }
};