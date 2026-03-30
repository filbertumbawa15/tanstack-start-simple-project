import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils'; // Ensure this path is correct
import { REQUIRED_FIELD } from '@/constants/validation'; // Ensure this path is correct

export const asalProspekSchema = z.object({
  id: z.number().optional(),
  namaasalprospek: z
    .string()
    .nonempty({ message: dynamicRequiredMessage('NAMA ASAL PROSPEK') }),
  statusaktif: z.number().min(1, `${REQUIRED_FIELD}`),
  statusaktif_text: z.string().nullable().optional(),
});

export type AsalProspekInput = z.infer<typeof asalProspekSchema>;