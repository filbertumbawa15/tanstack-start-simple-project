import { REQUIRED_FIELD } from '@/constants/validation';
import { z } from 'zod';
import { dynamicRequiredMessage } from '../utils';

export const prospekPerMarketingSchema = z.object({
  namamarketing: z.string().nonempty('Nama Marketing wajib diisi'),
  kodemarketing: z.string().nonempty('Kode Marketing wajib diisi'), // roleId is a number  should be positive
  data: z
    .array(z.number().min(1, 'Prospek ID must be a positive number')) // acoIds must be an array of positive numbers
    .nonempty('Wajib pilih salah satu prospek')
});

// Type derived from the schema for type-checking
export type ProspekPerMarketingInput = z.infer<typeof prospekPerMarketingSchema>;
