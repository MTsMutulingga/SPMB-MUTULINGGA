
import React from 'react';
import { SPMBFormData } from '../types';

interface RegistrationCardProps {
  data: SPMBFormData;
  onClose: () => void;
}

export const RegistrationCard: React.FC<RegistrationCardProps> = ({ data, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[200] flex items-center justify-center p-4 print:p-0 print:bg-white print:relative print:inset-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
        {/* Header Controls */}
        <div className="bg-slate-50 p-4 border-b flex justify-between items-center print:hidden">
          <h3 className="font-bold text-slate-800">Preview Kartu Pendaftaran</h3>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg">Tutup</button>
            <button onClick={handlePrint} className="px-4 py-2 text-sm font-bold bg-[#800000] text-white hover:bg-red-900 rounded-lg shadow-sm">Cetak Kartu</button>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-8 bg-white" id="printable-card">
          <div className="border-4 border-double border-[#800000] p-6 relative">
            {/* School Logo & Title */}
            <div className="flex items-center gap-6 mb-8 border-b-2 border-[#800000] pb-4">
              <div className="w-20 h-20 bg-[#800000] rounded-2xl flex items-center justify-center text-white p-2 shadow-lg">
                {/* Logo Matahari Muhammadiyah Representative */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 2L13.5 6H10.5L12 2ZM12 22L10.5 18H13.5L12 22ZM22 12L18 13.5V10.5L22 12ZM2 12L6 10.5V13.5L2 12ZM19.07 4.93L16.24 7.76L14.83 6.34L17.66 3.51L19.07 4.93ZM4.93 19.07L7.76 16.24L6.34 14.83L3.51 17.66L4.93 19.07ZM19.07 19.07L16.24 16.24L17.66 14.83L20.49 17.66L19.07 19.07ZM4.93 4.93L7.76 7.76L9.17 6.34L6.34 3.51L4.93 4.93ZM12 8C9.79 8 8 9.79 8 12C8 14.21 9.79 16 12 16C14.21 16 16 14.21 16 12C16 9.79 14.21 8 12 8Z" />
                </svg>
              </div>
              <div className="flex-1">
                <h1 className="text-xl font-black uppercase tracking-tight text-[#800000]">KARTU BUKTI PENDAFTARAN</h1>
                <h2 className="text-lg font-bold text-slate-900 leading-tight">MTs MUHAMMADIYAH 01 PURBALINGGA</h2>
                <p className="text-sm font-medium text-blue-700">Terakreditasi A • Tahun Ajaran {data.tahunAjaran || '2024/2025'}</p>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No. Urut</div>
                <div className="text-2xl font-black text-[#800000]">{data.no}</div>
              </div>
            </div>

            {/* Student Info Grid */}
            <div className="grid grid-cols-12 gap-6 mb-8">
              <div className="col-span-8 space-y-3">
                <InfoRow label="Nama Calon Murid" value={data.namaSiswa} bold />
                <InfoRow label="NISN" value={data.nisn} />
                <InfoRow label="NIK" value={data.nik} />
                <InfoRow label="Tempat, Tgl Lahir" value={`${data.tempatLahir}, ${data.tanggalLahir}`} />
                <InfoRow label="Asal Sekolah" value={data.namaSekolah} />
                <InfoRow label="Alamat" value={`${data.alamat}, ${data.desaKelurahan}, ${data.kecamatan}, ${data.kabupaten}, ${data.provinsi}`} />
              </div>
              <div className="col-span-4 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-4 aspect-[3/4] bg-slate-50 relative">
                <div className="text-slate-300 text-[10px] text-center font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase tracking-widest leading-relaxed">Pas Foto<br/>3 x 4</div>
              </div>
            </div>

            {/* Footer Signatures */}
            <div className="grid grid-cols-2 gap-12 mt-12 text-center text-sm">
              <div>
                <p className="mb-20">Orang Tua / Wali Murid,</p>
                <div className="border-b border-slate-800 w-48 mx-auto"></div>
                <p className="mt-2 font-bold">( {data.namaAyah || data.namaIbu || '....................'} )</p>
              </div>
              <div>
                <p className="mb-2 text-xs">Purbalingga, ..............................</p>
                <p className="mb-16 italic text-slate-500">Petugas Pendaftaran,</p>
                <div className="border-b border-slate-800 w-48 mx-auto"></div>
                <p className="mt-2 font-bold">( ....................................... )</p>
              </div>
            </div>

            {/* Footnote */}
            <div className="mt-12 pt-4 border-t border-slate-200 flex justify-between items-end">
              <div className="text-[9px] text-slate-500 italic max-w-xs leading-relaxed">
                * Simpan kartu ini sebagai bukti pendaftaran resmi. Info lebih lanjut hubungi sekretariat pendaftaran MTs Muhammadiyah 01 Purbalingga.
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-white border border-slate-300 p-1 flex items-center justify-center">
                  <div className="text-[8px] font-black text-slate-800">QR-CODE</div>
                </div>
                <span className="text-[7px] font-mono mt-1 text-slate-400 uppercase tracking-tighter">ID: {data.id.substring(0, 10)}</span>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-8 h-8 bg-yellow-400 -m-1 clip-path-polygon"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoRow: React.FC<{ label: string; value: string; bold?: boolean }> = ({ label, value, bold }) => (
  <div className="flex text-sm items-start">
    <span className="w-32 text-slate-500 shrink-0">{label}</span>
    <span className="mr-3 text-slate-400 font-bold">:</span>
    <span className={`flex-1 ${bold ? 'font-bold text-[#800000]' : 'font-medium text-slate-700'}`}>{value || '-'}</span>
  </div>
);
