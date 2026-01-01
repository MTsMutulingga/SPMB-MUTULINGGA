
export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  role: 'ADMIN' | 'STAFF';
}

export interface SPMBFormData {
  id: string;           // Unique ID for identification
  // A - M: Data Pribadi & Profil
  no: string;           // A
  namaSiswa: string;    // B
  nisLokal: string;     // C
  nisn: string;         // D
  nik: string;          // E
  tempatLahir: string;  // F
  tanggalLahir: string; // G
  agama: string;        // H
  wargaNegara: string;  // I
  jenisKelamin: string; // J
  hobi: string;         // K
  anakKe: string;       // L
  jumlahSaudara: string;// M
  
  // N - X: Tempat Tinggal & Kontak
  jenisTempatTinggal: string; // N
  alamat: string;             // O
  provinsi: string;           // P
  kabupaten: string;          // Q
  kecamatan: string;          // R
  desaKelurahan: string;      // S
  kodePos: string;            // T
  nomorTelepon: string;       // U
  jarakTempatTinggal: string; // V
  transportasi: string;       // W
  jarakTempuh: string;        // X
  
  // Y - AH: Keluarga (Ayah)
  noKK: string;               // Y
  namaKepalaKeluarga: string; // Z
  namaAyah: string;           // AA
  nikAyah: string;            // AB
  tempatLahirAyah: string;    // AC
  tglLahirAyah: string;       // AD
  statusAyah: string;         // AE
  pekerjaanAyah: string;      // AF
  penghasilanAyah: string;    // AG
  pendidikanAyah: string;     // AH
  
  // AI - AP: Keluarga (Ibu)
  namaIbu: string;           // AI
  nikIbu: string;            // AJ
  tempatLahirIbu: string;    // AK
  tglLahirIbu: string;       // AL
  statusIbu: string;         // AM
  pekerjaanIbu: string;      // AN
  penghasilanIbu: string;    // AO
  pendidikanIbu: string;     // AP
  
  // AQ - AV: Wali
  namaWali: string;          // AQ
  tahunLahirWali: string;    // AR
  nikWali: string;           // AS
  pendidikanWali: string;    // AT
  pekerjaanWali: string;     // AU
  penghasilanWali: string;   // AV
  
  // AW - BA: Kesejahteraan & Rumah
  kksKps: boolean;           // AW (Checklist)
  pkh: boolean;              // AX (Checklist)
  pip: boolean;              // AY (Checklist)
  kip: boolean;              // AZ (Checklist)
  statusKepemilikanRumah: string; // BA (EMIS)
  
  // BB - BG: Alamat Ortu
  alamatOrtu: string;        // BB
  provinsiOrtu: string;      // BC
  kabupatenOrtu: string;     // BD
  kecamatanOrtu: string;     // BE
  desaKelurahanOrtu: string; // BF
  kodePosOrtu: string;       // BG
  
  // BH - BQ: Sekolah Asal
  tahunAjaran: string;       // BH
  jenisLembaga: string;      // BI
  statusSekolah: string;     // BJ
  npsn: string;              // BK
  namaSekolah: string;       // BL
  lokasiSekolah: string;     // BM
  noPesertaUN: string;       // BN
  noBlankoSkhu: string;      // BO
  noSeriIjazah: string;      // BP
  totalNilaiUN: string;      // BQ

  // Metadata
  userId: string;
  createdAt: string;
}

export type FormStep = 
  | 'PERSONAL' 
  | 'ADDRESS' 
  | 'FAMILY'
  | 'WELFARE_ORTU'
  | 'PREVIOUS_SCHOOL';

export interface StepInfo {
  id: FormStep;
  label: string;
  description: string;
}

export type AppView = 'FORM' | 'RECORDS' | 'LOGIN' | 'REGISTER' | 'PRINT_PREVIEW';

export interface GeoItem {
  id: string;
  name: string;
}
