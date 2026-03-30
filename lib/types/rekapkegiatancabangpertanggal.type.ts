import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllRekapKegiatanCabangPerTanggal {
  data: IRekapKegiatanCabangPerTanggal[];
  pagination: IMeta;
}
export interface IRekapKegiatanCabangPerTanggal {
  id: number; 
  cabang: string;
  tglbukti: string;
  jumlah: string;
  tgldari: string;
  tglsampai: string;
}

export interface IFilterRekapKegiatanCabangPerTanggal {
  cabang: string;
  tglbukti: string;
  jumlah: string;
  tgldari: string;
  tglsampai: string;
}

export const rekapkegiatanCabangpertanggalFilters = {
  cabang: '',
  tglbukti: '',
  jumlah: '',
  tgldari: '',
  tglsampai: '',
}