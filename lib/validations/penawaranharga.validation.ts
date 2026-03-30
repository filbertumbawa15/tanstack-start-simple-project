import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';
import { REQUIRED_FIELD } from '@/constants/validation';

// Helper untuk Optional
const optionalStringCoerce = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === "") return undefined;
    return String(val);
  },
  z.string().optional()
);

export const penawaranHargaDetailSchema = z.object({
  id: z.number().optional(),
  hitungmodal_nobukti: z.string().nullable(),
  nilaimodalsebelumppn: z.number().nullable(),
  nilaimodal: z.number().nullable(),
});

export type PenawaranHargaDetailInput = z.infer<
  typeof penawaranHargaDetailSchema
>;

export const penawaranhargaSchema = z
  .object({
    // =========================================
    // 1. FIELD WAJIB (REQUIRED)
    // =========================================

    tglbukti: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('TANGGAL BUKTI') })
    ),

    prospek_id: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Prospek wajib diisi' })
    ),

    jenisorderan_id: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Jenis Orderan wajib diisi' })
    ),

    pembayaran_id: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Pembayaran wajib diisi' })
    ),

    statusppn: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Status PPN wajib diisi' })
    ),

    comodity: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Commodity wajib diisi' })
    ),

    contactperson: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Contact Person wajib diisi' })
    ),

    // --- UPDATE: TONASE SEKARANG WAJIB DIISI ---
    tonase20feet: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Tonase 20 Feet wajib diisi' })
    ),

    tonase40feet: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: 'Tonase 40 Feet wajib diisi' })
    ),

    // =========================================
    // 2. FIELD OPTIONAL
    // =========================================
    prospeknama: optionalStringCoerce,
    jenisorderannama: optionalStringCoerce,
    pembayarannama: optionalStringCoerce,
    statustanpaasuransi: optionalStringCoerce,
    tanpaasuransinama: optionalStringCoerce,
    statustampilasuransi: optionalStringCoerce,
    tampilasuransinama: optionalStringCoerce,

    jenismuatan_id: optionalStringCoerce,
    jenismuatan: optionalStringCoerce,

    keteranganorderan: optionalStringCoerce,
    note: optionalStringCoerce,
    namabank: optionalStringCoerce,
    bank: optionalStringCoerce,
    norekening: optionalStringCoerce,
    keteranganasuransi: optionalStringCoerce,
    dp1: optionalStringCoerce,
    dp2: optionalStringCoerce,
    dp3: optionalStringCoerce,

    // =========================================
    // 3. ARRAY OPTIONAL (INCLUDE & EXCLUDE)
    // =========================================

    biayagroupinclude: z
      .array(z.string())
      .optional()
      .default([]),

    biayagroupexclude: z
      .array(z.string())
      .optional()
      .default([]),

    // =========================================
    // 4. LAINNYA
    // =========================================

    details: z.array(penawaranHargaDetailSchema).min(1),
    jumlahtop: z.any().nullable().optional(),
    lampiran: z.array(z.any()).nullable().optional(),

    cabang_id: z.coerce
      .number()
      .min(1, { message: `${REQUIRED_FIELD} (Cabang)` }),

    user_id: z.coerce
      .number()
      .min(1, { message: `${REQUIRED_FIELD} (User)` }),
  })
  .superRefine((val, ctx) => {
    // console.log("SuperRefine Data:", val);
    if (val.jenisorderannama === 'MUATAN') {
      if (!val.statustanpaasuransi) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['tanpaasuransinama'],
          message: 'Tanpa Asuransi wajib dipilih'
        });
      }

      if (!val.statustampilasuransi) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['tampilasuransinama'],
          message: 'Tampil Asuransi wajib dipilih'
        });
      }

      if (!val.jenismuatan) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['jenismuatan'],
          message: 'Jenis Muatan wajib dipilih'
        });
      }
    }
  });

export type PenawaranhargaInput = z.infer<typeof penawaranhargaSchema>;