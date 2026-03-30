import { z } from 'zod';

export const cloudLearningSchema = z.object({
  id: z.number().optional(), // Opsional karena saat Create data belum punya ID

  bagiancloudlearning_id: z.coerce
    .number({
      required_error: 'Folder wajib dipilih',
      invalid_type_error: 'Folder wajib dipilih'
    })
    .min(1, { message: 'Silakan pilih folder / bagian terlebih dahulu' }),

  bagiancloudlearning_text: z.string().optional(),

  keterangan: z.string({ required_error: 'Judul video wajib diisi' })
    .min(1, 'Judul video tidak boleh kosong')
    .max(255, 'Judul video maksimal 255 karakter'),

  link: z.string({ required_error: 'Link Google Drive wajib diisi' })
    .min(1, 'Link Google Drive tidak boleh kosong')
    .url('Format link harus berupa URL yang valid (contoh: https://...)'),

  statusaktif: z.coerce.number().default(1),
  statusaktif_text: z.string().optional()
});

// Mengekstrak tipe data dari Schema Zod untuk digunakan di useForm
export type CloudLearningInput = z.infer<typeof cloudLearningSchema>;