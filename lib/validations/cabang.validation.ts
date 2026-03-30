import { REQUIRED_FIELD } from '@/constants/validation';
import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';

export const cabangSchema = z.object({
  id: z.number().optional(),
  kodecabang: z
    .string()
    .nonempty({ message: dynamicRequiredMessage('KODE CABANG') }),
  nama: z.string().nonempty({ message: dynamicRequiredMessage('NAMA') }),
  keterangan: z.string().optional(),
  statusaktif: z.string().nonempty({ message: `${REQUIRED_FIELD}` }),
});
export type CabangInput = z.infer<typeof cabangSchema>;
