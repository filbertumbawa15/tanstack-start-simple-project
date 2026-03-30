import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';

// --- HELPER FUNCTIONS ---
// Mengubah Null/Number/Undefined menjadi String (untuk field optional)
const optionalStringCoerce = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === "") return undefined;
    return String(val);
  },
  z.string().optional()
);

// Mengubah Null/String/Undefined menjadi Number (untuk field optional)
const optionalNumberCoerce = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === "") return undefined;
    return Number(val);
  },
  z.number().optional()
);

export const hitungmodalImportSchema = z.object({
  // =========================================
  // 1. IDENTITAS & UMUM (WAJIB)
  // =========================================

  // Gunakan preprocess agar jika input null/undefined, dianggap string kosong
  // lalu kena validasi .min(1)
  tglbukti: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('TANGGAL BUKTI') })
  ),

  // Gunakan coerce.number agar string "1" dianggap angka 1
  prospek_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('PROSPEK'),
      invalid_type_error: dynamicRequiredMessage('PROSPEK')
    })
    .min(1, { message: dynamicRequiredMessage('PROSPEK') }),

  prospeknama: optionalStringCoerce,

  jenisorderan_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('JENIS ORDERAN'),
      invalid_type_error: dynamicRequiredMessage('JENIS ORDERAN')
    })
    .min(1, { message: dynamicRequiredMessage('JENIS ORDERAN') }),

  jenisorderannama: optionalStringCoerce,

  // =========================================
  // 2. DETAIL MUATAN (IMPORT)
  // =========================================

  negaraasal: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('NEGARA ASAL') })
  ),

  container_id_import: z.coerce
    .number({
      required_error: dynamicRequiredMessage('CONTAINER'),
      invalid_type_error: dynamicRequiredMessage('CONTAINER')
    })
    .min(1, { message: dynamicRequiredMessage('CONTAINER') }),

  containernamaimport: optionalStringCoerce,

  jenisjalur_id_import: z.coerce
    .number({
      required_error: dynamicRequiredMessage('JENIS JALUR'),
      invalid_type_error: dynamicRequiredMessage('JENIS JALUR')
    })
    .min(1, { message: dynamicRequiredMessage('JENIS JALUR') }),

  jenisjalurnamaimport: optionalStringCoerce,

  // Optional IDs (Safe Coerce)
  lokasibongkar_id_import: optionalNumberCoerce,
  lokasibongkarimport: optionalStringCoerce,

  // =========================================
  // 3. KOMPONEN BIAYA & PAJAK (OPTIONAL / DEFAULTS)
  // =========================================

  // 👉 TAMBAHAN PPN & PPH
  nilaippn: z.coerce.number().optional().default(1.1),
  nilaipph: z.coerce.number().optional().default(2.0),

  nilaiasuransiimport: optionalNumberCoerce,
  premibiayaimport: optionalStringCoerce, // Biarkan string jika inputnya teks (misal "0.5%")

  biayaongkosimport: optionalNumberCoerce,
  biayaloloimport: optionalNumberCoerce,
  biayathcimport: optionalNumberCoerce,
  biayaburuhimport: optionalNumberCoerce,
  biayalainlainimport: optionalNumberCoerce,
  biayaasuransiimport: optionalNumberCoerce,

  // =========================================
  // 4. HASIL PERHITUNGAN (WAJIB)
  // =========================================

  persentasemarginimport: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('PERSENTASE MARGIN') })
  ),

  totalbiayaimport: z.coerce
    .number({
      required_error: 'Total Biaya tidak boleh kosong',
      invalid_type_error: 'Total Biaya tidak boleh kosong'
    })
    .min(1, { message: 'Total Biaya tidak boleh kosong' }),

  nilaiprofitimport: z.coerce
    .number({
      required_error: 'Nilai Profit tidak boleh kosong',
      invalid_type_error: 'Nilai Profit tidak boleh kosong'
    })
    .min(1, { message: 'Nilai Profit tidak boleh kosong' }),

  nilaimodalimport: z.coerce
    .number({
      required_error: 'Nilai Modal tidak boleh kosong',
      invalid_type_error: 'Nilai Modal tidak boleh kosong'
    })
    .min(1, { message: 'Nilai Modal tidak boleh kosong' }),

  nilaimodalsebelumppnimport: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN'),
      invalid_type_error: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN') }),
});

export type HitungmodalImportInput = z.infer<typeof hitungmodalImportSchema>;