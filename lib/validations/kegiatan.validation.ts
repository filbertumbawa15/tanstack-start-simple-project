import { z } from 'zod';
import { REQUIRED_FIELD } from '@/constants/validation';
import { dynamicRequiredMessage } from '../utils';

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

export const kegiatanSchema = z
  .object({
    tgl: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('TANGGAL BUKTI') })
    ),

    prospek_id: z.coerce
      .number({
        required_error: dynamicRequiredMessage('PROSPEK'),
        invalid_type_error: dynamicRequiredMessage('PROSPEK')
      })
      .min(1, { message: dynamicRequiredMessage('PROSPEK') }),

    bagiandetail_id: z.coerce
      .number({
        required_error: dynamicRequiredMessage('TAHAPAN'),
        invalid_type_error: dynamicRequiredMessage('TAHAPAN')
      })
      .min(1, { message: dynamicRequiredMessage('TAHAPAN') }),

    alamatkunjungan: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('ALAMAT KUNJUNGAN') })
    ),

    jamkunjungan: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z
        .string()
        .min(1, { message: dynamicRequiredMessage('JAM KUNJUNGAN') })
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Jam harus berformat HH:mm')
    ),

    keterangan: z.preprocess(
      (val) => (val === null || val === undefined ? '' : String(val)),
      z.string().min(1, { message: dynamicRequiredMessage('KETERANGAN') })
    ),
    lampiran: z
      .array(z.any())
      .min(1, { message: dynamicRequiredMessage('LAMPIRAN') }),
    prospeknama: optionalStringCoerce,
    bagiandetailnama: optionalStringCoerce,
    invoicenobukti: optionalStringCoerce,
    piutanginvoice: optionalStringCoerce,
    tglcetakinvoice: optionalStringCoerce,
    top: optionalStringCoerce,
    penawaranharga_nobukti: optionalStringCoerce,
    kordinatlokasikunjungan: optionalStringCoerce,
    statusmobile: optionalStringCoerce,
    tujuanvisitnama: optionalStringCoerce,
    statustercapainama: optionalStringCoerce,
    kendalakunjungan: optionalStringCoerce,
    informasikunjungan: optionalStringCoerce,
    angkadibahas: optionalStringCoerce,
    nominalinvoice: optionalNumberCoerce,
    shippernoorderdetail_id: optionalNumberCoerce,
    shipper_id: optionalNumberCoerce,
    tujuanvisit_id: optionalNumberCoerce,
    statustercapai_id: optionalNumberCoerce,
  })
  .superRefine((val, ctx) => {
    if (val.bagiandetailnama === 'PENAWARAN') {
      if (!val.penawaranharga_nobukti) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['penawaranharga_nobukti'],
          message: `${REQUIRED_FIELD} (No Bukti Penawaran)`,
        });
      }
    }
  });

export type KegiatanInput = z.infer<typeof kegiatanSchema>;