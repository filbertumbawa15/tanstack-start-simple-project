import { IMeta } from './error.type';

// --- Interface untuk Response All Data (Grid) ---
export interface IAllCloudLearning {
  data: ICloudLearning[];
  pagination: IMeta;
}

// --- Interface Data Utama (Master Video) ---
export interface ICloudLearning {
  nomor?: number; // Digunakan untuk urutan di Grid
  id: number;
  bagiancloudlearning_id: number;
  bagiancloudlearning_text?: string; // Untuk menampilkan nama Folder di Grid
  keterangan: string; // Judul Video
  link: string;       // Link Google Drive
  statusaktif: number;
  statusaktif_text?: string; // Untuk memproses JSON memo warna status
  modifiedby: string;
  created_at: string;
  updated_at: string;
}

// --- Interface untuk Filtering di Grid ---
export interface IFilterCloudLearning {
  bagiancloudlearning_text?: string;
  keterangan?: string;
  link?: string;
  statusaktif?: string;
  modifiedby?: string;
  created_at?: string;
  updated_at?: string;
  text?: string; // Umumnya digunakan untuk global search
}

// --- Default Filter Values ---
export const cloudLearningFilters: IFilterCloudLearning = {
  bagiancloudlearning_text: '',
  keterangan: '',
  link: '',
  statusaktif: '',
  modifiedby: '',
  created_at: '',
  updated_at: '',
  text: '',
};

// ==========================================
// DATA SOAL EVALUASI (Jika dibutuhkan di Master)
// ==========================================

export interface IAllCloudLearningSoal {
  data: ICloudLearningSoal[];
  pagination?: IMeta;
}

export interface ICloudLearningSoal {
  nomor?: number; // Tambahan untuk index row di Grid
  id: number;
  cloudlearning_id: number;
  pertanyaan: string;
  opsi_a: string;
  opsi_b: string;
  opsi_c: string;
  opsi_d: string;
  kunci_jawaban: string;
  statusaktif: number;
  statusaktif_text?: string; // Tambahan untuk merender badge status
  modifiedby: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// DATA PARTISIPAN / HASIL EVALUASI (TAB 2)
// ==========================================

export interface IAllCloudLearningSubmit {
  data: ICloudLearningSubmitHeader[];
  pagination?: IMeta;
  totalRows?: number;
}

// --- Interface Grid 1 (Header Partisipan) ---
export interface ICloudLearningSubmitHeader {
  nomor?: number;
  id: number;
  cloudlearning_id: number;
  user_id: number;
  nama_user: string; // Hasil join dari tabel users
  waktu_submit: string;
  total_benar: number;
  total_salah: number;
  skor_akhir: number;
  statusaktif: number;

  // Array bersarang (nested) untuk menampung detail jawaban
  details?: ICloudLearningSubmitDetail[];
}

// --- Interface Grid 2 (Detail Jawaban) ---
export interface ICloudLearningSubmitDetail {
  nomor?: number;
  id: number;
  header_id: number;
  soal_id: number;
  pertanyaan: string;    // Hasil join dari tabel soal
  kunci_jawaban: string; // Hasil join dari tabel soal
  jawaban_user: string;
  is_correct: number;    // 1 = Benar, 0 = Salah
}

// --- Interface Filter Grid 1 ---
export interface IFilterSubmitHeader {
  nama_user?: string;
  skor_akhir?: string;
  waktu_submit?: string;
  text?: string;
}

// --- Default Filter Values ---
export const submitHeaderFilters: IFilterSubmitHeader = {
  nama_user: '',
  skor_akhir: '',
  waktu_submit: '',
  text: '',
};

export interface BulkSyncSoalPayload {
  cloudlearning_id: number;
  soalList: any[];
}