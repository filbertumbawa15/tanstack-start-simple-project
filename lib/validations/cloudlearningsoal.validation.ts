import { z } from 'zod';

// ==========================================
// SCHEMA VALIDASI UNTUK SOAL EVALUASI
// ==========================================
export const cloudLearningSoalSchema = z.object({
  cloudlearning_id: z
    .number({ required_error: 'ID Video tidak ditemukan' })
    .min(1, 'Pilih video master terlebih dahulu'),

  pertanyaan: z
    .string({ required_error: 'Pertanyaan wajib diisi' })
    .min(1, 'Pertanyaan tidak boleh kosong')
    .max(500, 'Pertanyaan maksimal 500 karakter'),

  opsi_a: z
    .string({ required_error: 'Opsi A wajib diisi' })
    .min(1, 'Opsi A tidak boleh kosong')
    .max(255, 'Opsi A maksimal 255 karakter'),

  opsi_b: z
    .string({ required_error: 'Opsi B wajib diisi' })
    .min(1, 'Opsi B tidak boleh kosong')
    .max(255, 'Opsi B maksimal 255 karakter'),

  opsi_c: z
    .string({ required_error: 'Opsi C wajib diisi' })
    .min(1, 'Opsi C tidak boleh kosong')
    .max(255, 'Opsi C maksimal 255 karakter'),

  opsi_d: z
    .string({ required_error: 'Opsi D wajib diisi' })
    .min(1, 'Opsi D tidak boleh kosong')
    .max(255, 'Opsi D maksimal 255 karakter'),

  kunci_jawaban: z
    .enum(['A', 'B', 'C', 'D', 'E'], {
      required_error: 'Kunci jawaban wajib dipilih',
      invalid_type_error: 'Pilihan kunci jawaban tidak valid',
    }),

  statusaktif: z
    .number({ required_error: 'Status aktif wajib diisi' }),
});

// Export tipe datanya agar bisa dipakai di form
export type CloudLearningSoalInput = z.infer<typeof cloudLearningSoalSchema>;

// Skema untuk 1 baris soal
const soalObjectSchema = z.object({
  id: z.number().optional(), // Opsional karena saat Add (Tambah Soal Baru), ID belum ada
  cloudlearning_id: z.number().min(1, 'Video master tidak valid'),
  pertanyaan: z.string({ required_error: 'Wajib diisi' })
    .min(1, 'Wajib diisi')
    .max(500, 'Maksimal 500 karakter'),
  opsi_a: z.string({ required_error: 'Wajib diisi' })
    .min(1, 'Wajib diisi')
    .max(255, 'Maksimal 255 karakter'),
  opsi_b: z.string({ required_error: 'Wajib diisi' })
    .min(1, 'Wajib diisi')
    .max(255, 'Maksimal 255 karakter'),
  opsi_c: z.string({ required_error: 'Wajib diisi' })
    .min(1, 'Wajib diisi')
    .max(255, 'Maksimal 255 karakter'),
  opsi_d: z.string({ required_error: 'Wajib diisi' })
    .min(1, 'Wajib diisi')
    .max(255, 'Maksimal 255 karakter'),
  kunci_jawaban: z.enum(['A', 'B', 'C', 'D'], { required_error: 'Pilih kunci jawaban' }),
  statusaktif: z.number()
});

// Skema utama yang membungkus soalList (digunakan di useForm)
export const bulkCloudLearningSoalSchema = z.object({
  soalList: z.array(soalObjectSchema).min(1, 'Minimal harus ada 1 soal')
});

// Export Type agar dikenali TypeScript di file Form dan Grid
export type BulkCloudLearningSoalInput = z.infer<typeof bulkCloudLearningSoalSchema>;