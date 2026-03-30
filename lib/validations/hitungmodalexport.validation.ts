import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';

// --- HELPER FUNCTIONS ---
const optionalStringCoerce = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === "") return undefined;
    return String(val);
  },
  z.string().optional()
);

const optionalNumberCoerce = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === "") return undefined;
    return Number(val);
  },
  z.number().optional()
);

export const hitungmodalExportSchema = z.object({
  // =========================================
  // 1. FIELD WAJIB STRING (Required)
  // Aman dari null -> ubah jadi "" -> validasi min(1) jalan
  // =========================================

  tglbukti: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('TANGGAL BUKTI') })
  ),

  negaratujuan: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('NEGARA TUJUAN') })
  ),

  persentasemarginexport: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('PROFIT MARGIN') })
  ),

  // =========================================
  // 2. FIELD WAJIB NUMBER (Required)
  // Menggunakan z.coerce.number agar string "1" jadi 1
  // =========================================

  prospek_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('PROSPEK'),
      invalid_type_error: dynamicRequiredMessage('PROSPEK')
    })
    .min(1, { message: dynamicRequiredMessage('PROSPEK') }),

  jenisorderan_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('JENIS ORDERAN'),
      invalid_type_error: dynamicRequiredMessage('JENIS ORDERAN')
    })
    .min(1, { message: dynamicRequiredMessage('JENIS ORDERAN') }),

  container_id_export: z.coerce
    .number({
      required_error: dynamicRequiredMessage('CONTAINER'),
      invalid_type_error: dynamicRequiredMessage('CONTAINER')
    })
    .min(1, { message: dynamicRequiredMessage('CONTAINER') }),

  jenisjalur_id_export: z.coerce
    .number({
      required_error: dynamicRequiredMessage('JENIS JALUR'),
      invalid_type_error: dynamicRequiredMessage('JENIS JALUR')
    })
    .min(1, { message: dynamicRequiredMessage('JENIS JALUR') }),

  totalbiayaexport: z.coerce
    .number({
      required_error: dynamicRequiredMessage('TOTAL BIAYA'),
      invalid_type_error: dynamicRequiredMessage('TOTAL BIAYA')
    })
    .min(1, { message: dynamicRequiredMessage('TOTAL BIAYA') }),

  nilaiprofitexport: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI PROFIT'),
      invalid_type_error: dynamicRequiredMessage('NILAI PROFIT')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI PROFIT') }),

  nilaimodalexport: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI MODAL'),
      invalid_type_error: dynamicRequiredMessage('NILAI MODAL')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI MODAL') }),
  nilaimodalsebelumppnexport: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN'),
      invalid_type_error: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN') }),

  // =========================================
  // 3. FIELD OPTIONAL (Safe Coerce)
  // =========================================

  // String Optionals
  prospeknama: optionalStringCoerce,
  jenisorderannama: optionalStringCoerce,
  containernamaexport: optionalStringCoerce,
  jenisjalurnamaexport: optionalStringCoerce,
  lokasimuatexport: optionalStringCoerce,
  premibiayaexport: optionalStringCoerce, // Asumsi ini string, ubah ke number jika nominal

  nilaippn: z.coerce.number().optional().default(1.1),
  nilaipph: z.coerce.number().optional().default(2.0),

  // Number Optionals
  lokasimuat_id_export: optionalNumberCoerce,
  nilaiasuransiexport: optionalNumberCoerce,
  biayaongkosexport: optionalNumberCoerce,
  biayafreightexport: optionalNumberCoerce,
  biayawarkatexport: optionalNumberCoerce,
  biayaburuhexport: optionalNumberCoerce,
  biayakuliexport: optionalNumberCoerce,
  biayalainlainexport: optionalNumberCoerce,
  biayaasuransiexport: optionalNumberCoerce,
});

export type HitungmodalExportInput = z.infer<typeof hitungmodalExportSchema>;