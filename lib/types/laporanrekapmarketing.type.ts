import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllLaporanRekapMarketing {
  data: ILaporanRekapMarketing[];
  pagination: IMeta;
}
export interface ILaporanRekapMarketing {
  id: number;
  nama: string;
  statusaktif: string;
  kodemarketing: string;
  totalkegiatan: string;
  totalhitungmodal: string;
  totalpenawaran: string;
  totalprospek: string;
  totalclosing: string;
  totalfollowup: string;
  totalkunjungan: string;
  tgldari: string;
  tglsampai: string;
  cabang_id: string;
}

export interface IFilterLaporanRekapMarketing {
  nama: string;
  statusaktif: string;
  kodemarketing: string;
  totalkegiatan: string;
  totalhitungmodal: string;
  totalpenawaran: string;
  totalprospek: string;
  totalclosing: string;
  totalfollowup: string;
  totalkunjungan: string;
  tgldari: string;
  tglsampai: string;
  cabang_id: string;
}

export const laporanRekapMarketingFilters = {
  nama: '',
  statusaktif: '',
  kodemarketing: '',
  totalkegiatan: '',
  totalhitungmodal: '',
  totalpenawaran: '',
  totalprospek: '',
  totalclosing: '',
  totalfollowup: '',
  totalkunjungan: '',
  tgldari: '',
  tglsampai: '',
  cabang_id: '',
}