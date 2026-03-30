import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllRekapKegiatanPerTanggal {
  data: IRekapKegiatanPerTanggal[];
  pagination: IMeta;
}
export interface IRekapKegiatanPerTanggal {
  id: number;
  user_id_kegiatan: number;
  namamarketing: string;
  tglbukti: string;
  jumlah: string;
  jumlahhitungmodal: string;
  jumlahpenawaran: string;
  tgldari: string;
  tglsampai: string;
}

export interface IFilterRekapKegiatanPerTanggal {
  namamarketing: string;
  tglbukti: string;
  jumlah: string;
  jumlahhitungmodal: string;
  jumlahpenawaran: string;
  tgldari: string;
  tglsampai: string;
}

export const rekapkegiatanpertanggalFilters = {
  namamarketing: '',
  tglbukti: '',
  jumlah: '',
  jumlahhitungmodal: '',
  jumlahpenawaran: '',
  tgldari: '',
  tglsampai: '',
}