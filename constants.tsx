
import { StepInfo, SPMBFormData } from './types';

export const STEPS: StepInfo[] = [
  { id: 'PERSONAL', label: 'Identitas Siswa', description: 'Parameter Identitas Dasar' },
  { id: 'ADDRESS', label: 'Alamat & Kontak', description: 'Data Domisili & Transportasi' },
  { id: 'FAMILY', label: 'Data Keluarga', description: 'Data Ayah, Ibu, dan Wali' },
  { id: 'WELFARE_ORTU', label: 'Kesejahteraan & Ortu', description: 'Bantuan Sosial & Alamat Orang Tua' },
  { id: 'PREVIOUS_SCHOOL', label: 'Sekolah Asal', description: 'Riwayat Pendidikan Sebelumnya' },
];

export const INITIAL_FORM_DATA: Omit<SPMBFormData, 'userId' | 'createdAt'> = {
  id: '',
  // A - M
  no: '', namaSiswa: '', nisLokal: '', nisn: '', nik: '', tempatLahir: '', tanggalLahir: '', agama: '', wargaNegara: 'WNI', jenisKelamin: '',
  hobi: '', anakKe: '', jumlahSaudara: '',
  
  // N - X
  jenisTempatTinggal: '', alamat: '', provinsi: '', kabupaten: '', kecamatan: '', desaKelurahan: '', kodePos: '',
  nomorTelepon: '', jarakTempatTinggal: '', transportasi: '', jarakTempuh: '',
  
  // Y - AH
  noKK: '', namaKepalaKeluarga: '',
  namaAyah: '', nikAyah: '', tempatLahirAyah: '', tglLahirAyah: '', statusAyah: '', pekerjaanAyah: '', penghasilanAyah: '', pendidikanAyah: '',
  
  // AI - AP
  namaIbu: '', nikIbu: '', tempatLahirIbu: '', tglLahirIbu: '', statusIbu: '', pekerjaanIbu: '', penghasilanIbu: '', pendidikanIbu: '',
  
  // AQ - AV
  namaWali: '', tahunLahirWali: '', nikWali: '', pendidikanWali: '', pekerjaanWali: '', penghasilanWali: '',
  
  // AW - BA
  kksKps: false, pkh: false, pip: false, kip: false, statusKepemilikanRumah: '',
  
  // BB - BG
  alamatOrtu: '', provinsiOrtu: '', kabupatenOrtu: '', kecamatanOrtu: '', desaKelurahanOrtu: '', kodePosOrtu: '',
  
  // BH - BQ
  tahunAjaran: '2024/2025', jenisLembaga: '', statusSekolah: '', npsn: '', namaSekolah: '', lokasiSekolah: '',
  noPesertaUN: '', noBlankoSkhu: '', noSeriIjazah: '', totalNilaiUN: ''
};

export const RELIGIONS = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu', 'Lainnya'];
export const GENDERS = ['Laki-laki', 'Perempuan'];
export const CITIZENSHIPS = ['WNI', 'WNA'];
export const STATUS_LIFE = ['Masih Hidup', 'Meninggal Dunia', 'Tidak Diketahui'];
export const HOUSE_OWNERSHIP_EMIS = [
  'Milik Sendiri', 
  'Sewa/Kontrak', 
  'Menumpang', 
  'Rumah Dinas', 
  'Lainnya'
];

export const EDUCATION_LEVELS = [
  'Tidak Sekolah', 'SD/MI', 'SMP/MTs', 'SMA/MA', 'D1', 'D2', 'D3', 'D4/S1', 'S2', 'S3'
];

export const INCOME_RANGES = [
  'Tidak Berpenghasilan',
  'Kurang dari Rp 500.000',
  'Rp 500.000 - Rp 999.999',
  'Rp 1.000.000 - Rp 1.999.999',
  'Rp 2.000.000 - Rp 4.999.999',
  'Rp 5.000.000 - Rp 20.000.000',
  'Lebih dari Rp 20.000.000'
];

export const INSTITUTION_TYPES = [
  'TK / RA',
  'SD / MI',
  'SMP / MTs',
  'SMA / MA / SMK',
  'Pondok Pesantren',
  'Lainnya'
];

export const OCCUPATIONS = [
  'Tidak Bekerja',
  'Nelayan',
  'Petani',
  'Peternak',
  'PNS / TNI / Polri',
  'Karyawan Swasta',
  'Pedagang Kecil',
  'Pedagang Besar',
  'Wiraswasta',
  'Buruh',
  'Pensiunan',
  'Lainnya'
];

export const SCHOOL_LOCATIONS = [
  'Dalam Kabupaten',
  'Luar Kabupaten',
  'Luar Provinsi',
  'Luar Negeri'
];

export const TRANSPORTATION_OPTIONS = [
  'Jalan Kaki',
  'Kendaraan Pribadi',
  'Kendaraan Umum / Angkot',
  'Jemputan Sekolah',
  'Kereta Api',
  'Ojek',
  'Andong / Bendi / Sado / Dokar / Delman / Becak',
  'Perahu Penyeberangan / Rakit / Getek',
  'Lainnya'
];

export const RESIDENCE_TYPES = [
  'Bersama orang tua',
  'Wali',
  'Kos',
  'Asrama',
  'Panti Asuhan',
  'Lainnya'
];

export const DISTANCE_OPTIONS = [
  'Kurang dari 1 km',
  'Lebih dari 1 km'
];
