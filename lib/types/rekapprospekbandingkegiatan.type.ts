import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllRekapProspekBandingKegiatan {
  data: IProspekBandingKegiatan[];
  pagination: IMeta;
}
export interface IProspekBandingKegiatan {
  id: number; 
  kodeprospek: string;
  namamarketing: string;
  namashipper: string;
  jumlahkegiatan: string;
}

export interface IFilterProspekBandingKegiatan {
  kodeprospek: string;
  namamarketing: string;
  namashipper: string;
  jumlahkegiatan: string;
  tgldari: string;
  tglsampai: string;
}

export const rekapprospekbandingkegiatanFilters = {
  kodeprospek: '',
  namamarketing: '',
  namashipper: '',
  jumlahkegiatan: '',
  tgldari: '',
  tglsampai: '',
}