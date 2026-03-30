// lib/validation/tahapan.validation.ts
import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';
import { REQUIRED_FIELD } from '@/constants/validation';
import { tahapanDetailSchema } from './tahapandetail.validation';

export const tahapanSchema = z.object({
    id: z.number().optional(),

    kode: z // Menggunakan 'kode' persis seperti di gambar
        .string()
        .nonempty({ message: dynamicRequiredMessage('KODE') }), // Pesan error menggunakan 'KODE'

    keterangan: z // Menggunakan 'keterangan' persis seperti di gambar
        .string()
        .nonempty({ message: dynamicRequiredMessage('KETERANGAN') }), // Pesan error menggunakan 'KETERANGAN'

    modifiedby: z.string().nullable().optional(),
    created_at: z.string().nullable().optional(),
    updated_at: z.string().nullable().optional(),
    details: z.array(tahapanDetailSchema).min(1),
});

export type TahapanInput = z.infer<typeof tahapanSchema>;