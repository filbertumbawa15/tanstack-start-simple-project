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

export const hitungmodalSchema = z.object({
  // =========================================
  // 1. FIELD WAJIB STRING (Date & Text)
  // Menggunakan preprocess agar aman dari NULL
  // =========================================
  tglbukti: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('TANGGAL BUKTI') })
  ),

  persentasemargin: z.preprocess(
    (val) => (val === null || val === undefined ? '' : String(val)),
    z.string().min(1, { message: dynamicRequiredMessage('PROFIT MARGIN') })
  ),

  // =========================================
  // 2. FIELD WAJIB NUMBER (ID & Financial)
  // Menggunakan z.coerce.number + dynamicRequiredMessage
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

  asalmuat_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('ASAL MUAT'),
      invalid_type_error: dynamicRequiredMessage('ASAL MUAT')
    })
    .min(1, { message: dynamicRequiredMessage('ASAL MUAT') }),

  tujuanmuat_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('TUJUAN MUAT'),
      invalid_type_error: dynamicRequiredMessage('TUJUAN MUAT')
    })
    .min(1, { message: dynamicRequiredMessage('TUJUAN MUAT') }),

  container_id: z.coerce
    .number({
      required_error: dynamicRequiredMessage('CONTAINER'),
      invalid_type_error: dynamicRequiredMessage('CONTAINER')
    })
    .min(1, { message: dynamicRequiredMessage('CONTAINER') }),

  // --- Financial Values (Required) ---

  nilaippn: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI PPN'),
      invalid_type_error: dynamicRequiredMessage('NILAI PPN')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI PPN') }),

  nilaipph: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI PPH'),
      invalid_type_error: dynamicRequiredMessage('NILAI PPH')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI PPH') }),

  totalbiaya: z.coerce
    .number({
      required_error: dynamicRequiredMessage('TOTAL BIAYA'),
      invalid_type_error: dynamicRequiredMessage('TOTAL BIAYA')
    })
    .min(1, { message: dynamicRequiredMessage('TOTAL BIAYA') }),

  nilaiprofit: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI PROFIT'),
      invalid_type_error: dynamicRequiredMessage('NILAI PROFIT')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI PROFIT') }),

  nilaimodal: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI MODAL'),
      invalid_type_error: dynamicRequiredMessage('NILAI MODAL')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI MODAL') }),

  nilaimodalsebelumppn: z.coerce
    .number({
      required_error: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN'),
      invalid_type_error: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN')
    })
    .min(1, { message: dynamicRequiredMessage('NILAI MODAL SEBELUM PPN') }),


  // =========================================
  // 3. FIELD OPTIONAL STRING
  // Menggunakan optionalStringCoerce
  // =========================================
  prospeknama: optionalStringCoerce,
  jenisorderannama: optionalStringCoerce,
  asalmuatnama: optionalStringCoerce,
  tujuanmuatnama: optionalStringCoerce,
  containernama: optionalStringCoerce,
  premibiaya: optionalStringCoerce, // Asumsi ini string, ubah ke numberCoerce jika angka
  lokasimuat: optionalStringCoerce,
  keteranganmuat: optionalStringCoerce,
  lokasibongkar: optionalStringCoerce,
  keteranganbongkar: optionalStringCoerce,


  // =========================================
  // 4. FIELD OPTIONAL NUMBER
  // Menggunakan optionalNumberCoerce
  // =========================================
  nilaiasuransi: optionalNumberCoerce,
  biayafreight: optionalNumberCoerce,
  biayaLss: optionalNumberCoerce,
  biayakawalmuat: optionalNumberCoerce,
  biayaMuat: optionalNumberCoerce,
  biayakawalbongkar: optionalNumberCoerce,
  biayabongkar: optionalNumberCoerce,
  biayalainlain: optionalNumberCoerce,
  biayaongkosmuat: optionalNumberCoerce,
  biayaoppmuat: optionalNumberCoerce,
  biayalolomuat: optionalNumberCoerce,
  biayaongkosbongkar: optionalNumberCoerce,
  biayaoppbongkar: optionalNumberCoerce,
  biayalolobongkar: optionalNumberCoerce,
  biayatukardo: optionalNumberCoerce,
  biayakantor: optionalNumberCoerce,
  biayarefund: optionalNumberCoerce,
  biayatusla: optionalNumberCoerce,
  profit: optionalNumberCoerce,
  biayaasuransi: optionalNumberCoerce,
});

export type HitungmodalInput = z.infer<typeof hitungmodalSchema>;