
import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';
import { REQUIRED_FIELD } from '@/constants/validation';


export const inisialSchema = z.object({
  id: z.number().optional(),
  keterangan: z
    .string()
    .nonempty({ message: dynamicRequiredMessage('KETERANGAN') }),
  statusaktif: z.number().min(1, `${REQUIRED_FIELD}`),
  statusaktif_text: z.string().nullable().optional(),
  jenisshipper: z.number().min(1, `${REQUIRED_FIELD}`),
  jenisshipper_text: z.string().nullable().optional(),
});
export type InisialInput = z.infer<typeof inisialSchema>;
