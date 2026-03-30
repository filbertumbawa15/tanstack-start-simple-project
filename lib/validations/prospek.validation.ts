// lib/validation/prospekSchema.ts

import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';
import { REQUIRED_FIELD } from '@/constants/validation';

const emptyToUndefined = (val: unknown) => {
  if (val === null || val === undefined || val === "") return undefined;
  return String(val);
};

const optionalStringCoerce = z.preprocess(
  emptyToUndefined,
  z.string().optional()
);

const preprocessToNumber = (val: unknown) => {
  if (val === '' || val === null || val === undefined) return 0;
  const num = Number(val);
  return isNaN(num) ? 0 : num;
};

const StrictProspekSchema = z
  .object({
    id: z.number().optional(),
    pindahmarketing_id: z.any().optional(),

    namashipper: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('NAMA SHIPPER') })
    ),

    kodemarketing: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('KODE MARKETING') })
    ),

    email: z.preprocess(
      emptyToUndefined,
      z.string()
        .trim()
        .email({ message: 'Format email tidak valid' })
        .optional()
    ),

    nohp: z.preprocess(
      emptyToUndefined,
      z.string().optional()
    ),

    nowhatsapp: z.preprocess(
      emptyToUndefined,
      z.string()
        .min(10, { message: 'No. WhatsApp minimal 10 digit' })
        .max(13, { message: 'No. WhatsApp maksimal 13 digit' })
        .regex(/^\d+$/, 'No. WhatsApp hanya boleh angka')
        .optional()
    ),

    notelp: z.preprocess(
      emptyToUndefined,
      z.string().optional()
    ),

    contactperson: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('CONTACT PERSON') })
    ),

    jenisshipper: z.preprocess(
      preprocessToNumber,
      z.number().min(1, { message: dynamicRequiredMessage('JENIS SHIPPER') })
    ),

    inisial_id: z.preprocess(
      preprocessToNumber,
      z.number().min(1, { message: dynamicRequiredMessage('INISIAL') })
    ),

    statusaktif: z.preprocess(
      preprocessToNumber,
      z.number().min(1, { message: dynamicRequiredMessage('STATUS AKTIF') })
    ),

    asalprospek_id: z.preprocess(
      preprocessToNumber,
      z.number().min(1, { message: dynamicRequiredMessage('ASAL PROSPEK') })
    ),

    cabang_id: z.preprocess(
      preprocessToNumber,
      z.number().min(1, { message: `${REQUIRED_FIELD} (Cabang)` })
    ),

    user_id: z.preprocess(
      preprocessToNumber,
      z.number().min(1, { message: `${REQUIRED_FIELD} (User)` })
    ),

    jenisshipper_text: optionalStringCoerce,
    inisial_text: optionalStringCoerce,
    statusaktif_text: optionalStringCoerce,
    status: optionalStringCoerce,
    alamat: optionalStringCoerce,
    notelp_contactperson: optionalStringCoerce,
    asalprospek_text: optionalStringCoerce,
    keteranganlainnya: optionalStringCoerce,
    namamarketing: optionalStringCoerce,
    modifiedby: optionalStringCoerce,
    role_id: optionalStringCoerce,
    statusapprovalkacab_id: optionalStringCoerce,

    shipper_id: z.number().nullable().default(0),
    statusapprovalkacab: z.number().nullable().default(4),
    statusformat: z.number().nullable().default(0),
    statusapprovalradius: z.number().nullable().default(4),
  })
  .superRefine((data, ctx) => {
    if (!data.nowhatsapp && !data.email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['nowhatsapp'],
        message: 'Wajib isi salah satu: No Whatsapp atau Email'
      });
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['email'],
        message: 'Wajib isi salah satu: No Whatsapp atau Email'
      });
    }

    if (data.asalprospek_id === 8 && (!data.keteranganlainnya || data.keteranganlainnya.trim() === '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['keteranganlainnya'],
        message: 'Keterangan lainnya wajib diisi'
      });
    }
  });

const TransferProspekSchema = z
  .object({
    pindahmarketing_id: z.coerce.number().min(1, { message: 'Marketing tujuan harus dipilih' }),
    selected_ids: z.array(z.coerce.number()).min(1, { message: 'Minimal pilih satu data prospek' }),
    namashipper: z.any().optional(),
    kodemarketing: z.any().optional(),
    email: z.any().optional(),
    nohp: z.any().optional(),
    nowhatsapp: z.any().optional(),
    notelp: z.any().optional(),
    contactperson: z.any().optional(),
    jenisshipper: z.any().optional(),
    inisial_id: z.any().optional(),
    statusaktif: z.any().optional(),
    asalprospek_id: z.any().optional(),
    cabang_id: z.any().optional(),
    user_id: z.any().optional(),
  })
  .passthrough();

export const prospekSchema = z.union([TransferProspekSchema, StrictProspekSchema]);

export type ProspekInput = z.infer<typeof prospekSchema>;