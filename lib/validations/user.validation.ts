import { z } from 'zod';
import { isValidAscii } from './keyboard.validation';
import { REQUIRED_FIELD } from '@/constants/validation';
import { dynamicRequiredMessage } from '../utils';
import { getWhatsappNumberValidateOrNot } from '../apis/user.api';

export const userSchema = z.object({
  id: z.number().optional(),
  username: z
    .string({
      required_error: "Username wajib diisi",
    })
    .nonempty({ message: "Username tidak boleh kosong" }),
  name: z
    .string({
      required_error: "Nama wajib diisi",
    })
    .nonempty({ message: "Nama tidak boleh kosong" }),

  email: z
    .string({
      required_error: "Email wajib diisi",
    })
    .email(dynamicRequiredMessage('EMAIL'))
    .nonempty(dynamicRequiredMessage('EMAIL'))
    .refine(
      (val) => {
        if (!val) return true;
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(val);
      },
      { message: "Format email tidak valid" }
    ),

  nohp: z
    .string({
      required_error: "No. HP wajib diisi",
    })
    .nonempty(dynamicRequiredMessage('NO HP'))
    .min(11, { message: "No. HP minimal 11 digit" })
    .max(13, { message: "No. HP maksimal 13 digit" })
    .regex(/^\d+$/, { message: "No. HP harus berupa angka" }),

  cabang_id: z.coerce.number({
    required_error: dynamicRequiredMessage('CABANG'),
    invalid_type_error: dynamicRequiredMessage('CABANG'),
  }).min(1, { message: dynamicRequiredMessage('CABANG') }),

  cabang: z.string().nonempty(dynamicRequiredMessage('CABANG')),

  karyawanid: z.coerce.string({
    required_error: dynamicRequiredMessage('KARYAWAN ID'),
    invalid_type_error: dynamicRequiredMessage('KARYAWAN ID'),
  }).min(1, { message: dynamicRequiredMessage('KARYAWAN ID') }),

  karyawannama: z.string().nullable().optional(),

  statusaktif: z.coerce.number({
    required_error: dynamicRequiredMessage('STATUS AKTIF'),
    invalid_type_error: dynamicRequiredMessage('STATUS AKTIF'),
  }).min(1, { message: dynamicRequiredMessage('STATUS AKTIF') }),

  statusaktif_text: z.string().optional(),

  usermentor_id: z.coerce.number({
    invalid_type_error: dynamicRequiredMessage('USER MENTOR'),
  }).optional(),

  usermentornama: z.string().nullable().optional(),

  usermanager_id: z.coerce.number({
    invalid_type_error: dynamicRequiredMessage('USER MANAGER'),
  }).optional(),

  usermanagernama: z.string().nullable().optional(),
}).superRefine(async (data, ctx) => {
  const value = await getWhatsappNumberValidateOrNot(data.nohp);
  if (!value.exists) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['nohp'],
      message: 'No. HP tidak terdaftar di WhatsApp',
    });
  }
});

export type UserInput = z.infer<typeof userSchema>;

export const userRoleSchema = z.object({
  userId: z.number().min(1, 'User ID must be a positive number'),
  roleIds: z.array(z.string()).optional(),

  username: z.string().nonempty('Username wajib diisi')
});
export type UserRoleInput = z.infer<typeof userRoleSchema>;

export const userAclSchema = z.object({
  userId: z.number().min(1, 'User ID must be a positive number'),
  data: z
    .array(z.number().min(1, 'ACO ID must be a positive number'))
    .nonempty('ACO IDs must not be empty')
});

export type UserAclInput = z.infer<typeof userAclSchema>;
