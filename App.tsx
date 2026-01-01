import React, { useState, useEffect } from 'react';
import { SPMBFormData, AppView, User } from './types';
import { 
  STEPS, 
  INITIAL_FORM_DATA, 
  RELIGIONS, 
  GENDERS,
  HOUSE_OWNERSHIP_EMIS,
  OCCUPATIONS,
  TRANSPORTATION_OPTIONS,
  INCOME_RANGES,
  INSTITUTION_TYPES
} from './constants';
import { FormInput } from './components/FormInput';
import { AIAssistant } from './components/AIAssistant';
import { AutocompleteInput } from './components/AutocompleteInput';
import { geoService } from './services/geoService';
import { Auth } from './components/Auth';
import { RegistrationCard } from './components/RegistrationCard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('spmb_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [view, setView] = useState<AppView>(currentUser ? 'FORM' : 'LOGIN');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [registrations, setRegistrations] = useState<SPMBFormData[]>(() => {
    const saved = localStorage.getItem('spmb_database');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [formData, setFormData] = useState<SPMBFormData>(() => {
    const saved = localStorage.getItem('spmb_draft');
    return saved ? JSON.parse(saved) : INITIAL_FORM_DATA as SPMBFormData;
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedReg, setSelectedReg] = useState<SPMBFormData | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (currentUser && !editingId) {
      localStorage.setItem('spmb_draft', JSON.stringify(formData));
    }
  }, [formData, currentUser, editingId]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('spmb_session', JSON.stringify(user));
    setView('FORM');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('spmb_session');
    setView('LOGIN');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFinish = () => {
    if (!formData.namaSiswa || !formData.nisn || !formData.no) {
      alert("Mohon lengkapi No Urut, Nama Siswa, dan NISN.");
      return;
    }

    const newData: SPMBFormData = {
      ...formData,
      id: editingId || 'REG-' + Date.now(),
      userId: currentUser?.id || 'operator',
      createdAt: new Date().toISOString()
    };

    const updatedList = editingId 
      ? registrations.map(r => r.id === editingId ? newData : r)
      : [...registrations, newData];

    setRegistrations(updatedList);
    localStorage.setItem('spmb_database', JSON.stringify(updatedList));
    localStorage.removeItem('spmb_draft');
    setFormData(INITIAL_FORM_DATA as SPMBFormData);
    setEditingId(null);
    setCurrentStepIndex(0);
    setShowSuccess(true);
  };

  if (view === 'LOGIN') return <Auth onLogin={handleLogin} view="LOGIN" setView={setView} />;

  const currentStep = STEPS[currentStepIndex];
  const progressPercent = ((currentStepIndex + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {selectedReg && <RegistrationCard data={selectedReg} onClose={() => setSelectedReg(null)} />}

      {/* Modern Header */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-[100] border-b border-slate-200 px-6 py-4 flex items-center justify-between no-print shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-muh-maroon p-2.5 rounded-2xl shadow-lg shadow-red-900/20">
             <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L14.4 7.6L20 8.4L16 12.5L17.2 18.2L12 15.5L6.8 18.2L8 12.5L4 8.4L9.6 7.6L12 2Z" /></svg>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-black text-muh-maroon leading-tight tracking-tight uppercase">SPMB Mutulingga</h1>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{isOnline ? 'System Online' : 'System Offline'}</span>
            </div>
          </div>
        </div>

        <nav className="flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
          <button 
            onClick={() => setView('FORM')} 
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-tight transition-all duration-300 ${view === 'FORM' ? 'bg-white text-muh-maroon shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-muh-maroon'}`}
          >
            Pendaftaran
          </button>
          <button 
            onClick={() => setView('RECORDS')} 
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-tight transition-all duration-300 ${view === 'RECORDS' ? 'bg-white text-muh-maroon shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-muh-maroon'}`}
          >
            Basis Data
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Authenticated As</p>
            <p className="text-xs font-bold text-slate-700">{currentUser?.username}</p>
          </div>
          <button onClick={handleLogout} className="group p-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all active:scale-95 shadow-sm">
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-10">
        {view === 'FORM' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start animate-fade-in">
            {/* Elegant Sidebar Nav */}
            <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-28">
              <div className="bg-white rounded-4xl p-7 shadow-xl shadow-slate-200/50 border border-slate-100 ring-1 ring-slate-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1.5 h-6 bg-muh-gold rounded-full"></div>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tahapan Pengisian</h3>
                </div>
                <div className="space-y-3">
                  {STEPS.map((step, idx) => (
                    <button 
                      key={step.id} 
                      onClick={() => setCurrentStepIndex(idx)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-500 group relative overflow-hidden ${idx === currentStepIndex ? 'bg-muh-maroon text-white shadow-xl shadow-red-900/30' : 'hover:bg-slate-50 border border-transparent hover:border-slate-100'}`}
                    >
                      {idx === currentStepIndex && <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12"></div>}
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black border-2 transition-all duration-500 ${idx === currentStepIndex ? 'bg-white/20 border-white text-white' : 'border-slate-200 text-slate-400 group-hover:border-muh-maroon group-hover:text-muh-maroon'}`}>
                        {idx + 1}
                      </div>
                      <span className="text-xs font-bold tracking-tight">{step.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <AIAssistant onDataExtracted={(data) => setFormData(prev => ({ ...prev, ...data }))} />
            </aside>

            {/* Premium Form Content */}
            <div className="lg:col-span-9 space-y-8">
              <div className="bg-white rounded-5xl shadow-2xl shadow-slate-200/70 border border-slate-100 overflow-hidden ring-1 ring-slate-50">
                <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 p-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-muh-gold/20 text-muh-dark text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ring-1 ring-muh-gold/30">Step {currentStepIndex + 1} of {STEPS.length}</span>
                      </div>
                      <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">{currentStep.label}</h2>
                      <p className="text-sm text-slate-500 font-medium mt-1.5 italic opacity-80">{currentStep.description}</p>
                    </div>
                    <div className="flex flex-col items-end">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2.5">Progress Pengisian</span>
                       <div className="w-40 h-3 bg-slate-200 rounded-full overflow-hidden p-0.5 shadow-inner">
                          <div className="h-full bg-gradient-to-r from-muh-maroon to-muh-dark rounded-full transition-all duration-1000 ease-out" style={{ width: `${progressPercent}%` }}></div>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="p-10 md:p-14">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 animate-fade-in">
                    {currentStep.id === 'PERSONAL' && (
                      <>
                        <FormInput label="No. Urut Pendaftaran" name="no" value={formData.no} onChange={handleChange} placeholder="001" maxLength={3} required />
                        <FormInput label="Nama Lengkap Siswa" name="namaSiswa" value={formData.namaSiswa} onChange={handleChange} placeholder="Sesuai Akta Kelahiran" required />
                        <FormInput label="NISN" name="nisn" value={formData.nisn} onChange={handleChange} maxLength={10} required />
                        <FormInput label="NIK Calon Murid" name="nik" value={formData.nik} onChange={handleChange} maxLength={16} required />
                        <FormInput label="Tempat Lahir" name="tempatLahir" value={formData.tempatLahir} onChange={handleChange} />
                        <FormInput label="Tanggal Lahir" name="tanggalLahir" value={formData.tanggalLahir} onChange={handleChange} type="date" />
                        <FormInput label="Jenis Kelamin" name="jenisKelamin" value={formData.jenisKelamin} onChange={handleChange} options={GENDERS} />
                        <FormInput label="Agama" name="agama" value={formData.agama} onChange={handleChange} options={RELIGIONS} />
                      </>
                    )}

                    {currentStep.id === 'ADDRESS' && (
                      <>
                        <div className="md:col-span-2">
                          <FormInput label="Alamat Domisili Lengkap" name="alamat" value={formData.alamat} onChange={handleChange} type="textarea" placeholder="Dusun, RT/RW, Desa, Kecamatan" />
                        </div>
                        <AutocompleteInput label="Provinsi" value={formData.provinsi} onSelect={(i) => setFormData(f => ({...f, provinsi: i.name}))} fetchItems={geoService.getProvinces} />
                        <AutocompleteInput label="Kabupaten/Kota" value={formData.kabupaten} onSelect={(i) => setFormData(f => ({...f, kabupaten: i.name}))} fetchItems={() => Promise.resolve([])} disabled={!formData.provinsi} />
                        <FormInput label="Nomor WhatsApp Wali" name="nomorTelepon" value={formData.nomorTelepon} onChange={handleChange} placeholder="08xxxxxxxxxx" required />
                        <FormInput label="Transportasi Ke Sekolah" name="transportasi" value={formData.transportasi} onChange={handleChange} options={TRANSPORTATION_OPTIONS} />
                      </>
                    )}

                    {currentStep.id === 'FAMILY' && (
                      <div className="md:col-span-2 space-y-8">
                        <div className="bg-slate-50 p-8 rounded-4xl border border-slate-200/60 shadow-inner relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10">
                             <svg className="w-20 h-20 text-muh-maroon" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                          </div>
                          <h4 className="text-xs font-black text-muh-maroon uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-muh-gold rounded-full"></span> Ayah Kandung
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormInput label="Nama Lengkap Ayah" name="namaAyah" value={formData.namaAyah} onChange={handleChange} />
                            <FormInput label="Pekerjaan Utama" name="pekerjaanAyah" value={formData.pekerjaanAyah} onChange={handleChange} options={OCCUPATIONS} />
                          </div>
                        </div>
                        <div className="bg-slate-50 p-8 rounded-4xl border border-slate-200/60 shadow-inner relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10">
                             <svg className="w-20 h-20 text-muh-maroon" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                          </div>
                          <h4 className="text-xs font-black text-muh-maroon uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-muh-gold rounded-full"></span> Ibu Kandung
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormInput label="Nama Lengkap Ibu" name="namaIbu" value={formData.namaIbu} onChange={handleChange} />
                            <FormInput label="Pekerjaan Utama" name="pekerjaanIbu" value={formData.pekerjaanIbu} onChange={handleChange} options={OCCUPATIONS} />
                          </div>
                        </div>
                      </div>
                    )}

                    {currentStep.id === 'WELFARE_ORTU' && (
                       <>
                         <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">
                            <FormInput type="checkbox" label="KKS / KPS" name="kksKps" value={formData.kksKps} onChange={handleChange} />
                            <FormInput type="checkbox" label="PKH" name="pkh" value={formData.pkh} onChange={handleChange} />
                            <FormInput type="checkbox" label="PIP" name="pip" value={formData.pip} onChange={handleChange} />
                            <FormInput type="checkbox" label="KIP" name="kip" value={formData.kip} onChange={handleChange} />
                         </div>
                         <FormInput label="Status Kepemilikan Rumah" name="statusKepemilikanRumah" value={formData.statusKepemilikanRumah} onChange={handleChange} options={HOUSE_OWNERSHIP_EMIS} />
                         <FormInput label="Rerata Penghasilan" name="penghasilanAyah" value={formData.penghasilanAyah} onChange={handleChange} options={INCOME_RANGES} />
                       </>
                    )}

                    {currentStep.id === 'PREVIOUS_SCHOOL' && (
                      <>
                        <FormInput label="Nama Sekolah Asal" name="namaSekolah" value={formData.namaSekolah} onChange={handleChange} placeholder="MI / SD ..." required />
                        <FormInput label="Jenis Lembaga" name="jenisLembaga" value={formData.jenisLembaga} onChange={handleChange} options={INSTITUTION_TYPES} />
                        <FormInput label="NPSN Sekolah" name="npsn" value={formData.npsn} onChange={handleChange} maxLength={8} />
                        <FormInput label="Tahun Kelulusan" name="tahunAjaran" value={formData.tahunAjaran} onChange={handleChange} />
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50/80 border-t border-slate-100 p-10 flex justify-between items-center shadow-inner">
                  <button 
                    onClick={() => setCurrentStepIndex(p => Math.max(0, p - 1))}
                    disabled={currentStepIndex === 0}
                    className="px-8 py-4 rounded-2xl text-sm font-bold border border-slate-300 bg-white text-slate-500 disabled:opacity-30 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
                  >
                    Langkah Sebelumnya
                  </button>
                  
                  {currentStepIndex < STEPS.length - 1 ? (
                    <button 
                      onClick={() => setCurrentStepIndex(p => Math.min(STEPS.length - 1, p + 1))}
                      className="px-12 py-4 rounded-2xl text-sm font-black bg-muh-maroon text-white shadow-xl shadow-red-900/30 hover:bg-red-900 transition-all active:scale-95 tracking-tight"
                    >
                      Langkah Selanjutnya
                    </button>
                  ) : (
                    <button 
                      onClick={handleFinish}
                      className="px-14 py-4 rounded-2xl text-sm font-black bg-green-600 text-white shadow-xl shadow-green-900/30 hover:bg-green-700 transition-all active:scale-95 flex items-center gap-3"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      Simpan Data Pendaftaran
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-10 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 bg-white p-10 rounded-5xl border border-slate-100 shadow-xl shadow-slate-200/50">
              <div>
                <div className="flex items-center gap-3 mb-2">
                   <div className="w-10 h-10 bg-muh-maroon/10 text-muh-maroon rounded-2xl flex items-center justify-center">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/></svg>
                   </div>
                   <h2 className="text-3xl font-black text-slate-900 tracking-tight">Basis Data Calon Murid</h2>
                </div>
                <p className="text-sm text-slate-500 font-medium ml-1.5 opacity-80 italic">Menampilkan daftar pendaftar yang tersimpan di sistem lokal.</p>
              </div>
              <div className="flex gap-4">
                 <div className="bg-slate-50 px-6 py-4 rounded-3xl border border-slate-200 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total Entri</p>
                    <p className="text-xl font-black text-muh-maroon">{registrations.length}</p>
                 </div>
                 <button onClick={() => alert('Fitur Ekspor Excel sedang diintegrasikan.')} className="bg-green-600 text-white px-8 py-4 rounded-3xl text-xs font-black uppercase tracking-widest shadow-xl shadow-green-900/20 flex items-center gap-3 hover:bg-green-700 transition-all active:scale-95">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                    Download .XLSX
                 </button>
              </div>
            </div>

            <div className="bg-white rounded-5xl shadow-2xl border border-slate-100 overflow-hidden ring-1 ring-slate-50">
              <table className="w-full text-left">
                <thead className="bg-slate-50/80 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  <tr>
                    <th className="px-10 py-6">ID</th>
                    <th className="px-10 py-6">Identitas Calon Murid</th>
                    <th className="px-10 py-6">Sekolah Asal</th>
                    <th className="px-10 py-6 text-right">Opsi Pengelolaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {registrations.length === 0 ? (
                    <tr><td colSpan={4} className="px-10 py-32 text-center text-slate-400 italic font-medium">Belum ada data pendaftar. Gunakan menu Pendaftaran untuk memulai.</td></tr>
                  ) : (
                    registrations.sort((a,b) => parseInt(a.no) - parseInt(b.no)).map((reg) => (
                      <tr key={reg.id} className="group hover:bg-slate-50/50 transition-all duration-300">
                        <td className="px-10 py-8 text-xs font-black text-muh-maroon bg-slate-50/30">{reg.no}</td>
                        <td className="px-10 py-8">
                           <p className="text-sm font-black text-slate-800 tracking-tight mb-1">{reg.namaSiswa}</p>
                           <div className="flex gap-2">
                              <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">NISN: {reg.nisn}</span>
                              <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">NIK: {reg.nik}</span>
                           </div>
                        </td>
                        <td className="px-10 py-8">
                           <p className="text-xs font-bold text-slate-600 uppercase tracking-tight">{reg.namaSekolah || 'N/A'}</p>
                           <p className="text-[9px] text-slate-400 font-medium">{reg.jenisLembaga || '-'}</p>
                        </td>
                        <td className="px-10 py-8 text-right space-x-2">
                           <button onClick={() => setSelectedReg(reg)} title="Cetak Bukti" className="p-3 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-2xl transition-all active:scale-90 shadow-sm"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg></button>
                           <button onClick={() => { if(confirm('Hapus entri pendaftaran ini? Data tidak dapat dikembalikan.')) setRegistrations(p => p.filter(i => i.id !== reg.id)); }} title="Hapus Permanen" className="p-3 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-2xl transition-all active:scale-90 shadow-sm"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {showSuccess && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-fade-in">
           <div className="bg-white rounded-5xl p-12 text-center max-w-md w-full shadow-2xl animate-scale-up border border-slate-100 ring-1 ring-white/20">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                 <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">Data Berhasil Terarsip!</h3>
              <p className="text-sm text-slate-500 mt-3 mb-10 leading-relaxed italic">Entri pendaftaran telah diverifikasi dan disimpan secara permanen di basis data lokal sistem.</p>
              <button 
                onClick={() => { setShowSuccess(false); setView('RECORDS'); }} 
                className="w-full py-5 bg-muh-maroon text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-red-900/30 hover:bg-red-900 transition-all active:scale-95"
              >
                Kembali ke Basis Data
              </button>
           </div>
        </div>
      )}

      <footer className="py-10 text-center no-print">
         <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-slate-200"></div>
            <div className="w-2 h-2 bg-muh-gold rounded-full"></div>
            <div className="w-8 h-[1px] bg-slate-200"></div>
         </div>
         <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Integrated Digital Admission System</p>
         <p className="text-[9px] font-bold text-slate-400 mt-2">© 2024 MTs Muhammadiyah 01 Purbalingga • Made with Precision</p>
      </footer>
    </div>
  );
};

export default App;