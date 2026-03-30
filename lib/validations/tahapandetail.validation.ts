// lib/validation/tahapan-detail.validation.ts
import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';

export const tahapanDetailSchema = z.object({
    id: z.number().optional(), // ID detail (akan 0 jika baru)
    tahapan_id: z.number().nonnegative("ID Tahapan induk tidak valid").optional(), // ID Tahapan utama, harus ada saat update
    kode: z.string().nonempty({ message: dynamicRequiredMessage('KODE DETAIL') }),
    keterangan: z.string().nonempty({ message: dynamicRequiredMessage('KETERANGAN DETAIL') }),
    isNew: z.boolean().optional(), // Frontend-specific flag, not saved to DB
});

export type TahapanDetailInput = z.infer<typeof tahapanDetailSchema>;