import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllLaporanProspekHistoryDormant {
  data: ILaporanProspekHistoryDormant[];
  pagination: IMeta;
}
export interface ILaporanProspekHistoryDormant {
  id: number;
  nama: string;
  statusaktif: string;
  kodemarketing: string;

  totalprospeksebelumdormant: string;
  totalprospeksetelahdormant: string;
  totalprospekdormantyangdialihkanmarketinglain: string;

  tgldari: string;
  tglsampai: string;
  cabang_id: string;
}

export interface IFilterLapporanProspekHistoryDormant {
  nama: string;
  statusaktif: string;
  kodemarketing: string;

  totalprospeksebelumdormant: string;
  totalprospeksetelahdormant: string;
  totalprospekdormantyangdialihkanmarketinglain: string;

  tgldari: string;
  tglsampai: string;
  cabang_id: string;
}

export const laporanProspekHistoryDormantFilters = {
  nama: '',
  statusaktif: '',
  kodemarketing: '',

  totalprospeksebelumdormant: '',
  totalprospeksetelahdormant: '',
  totalprospekdormantyangdialihkanmarketinglain: '',

  tgldari: '',
  tglsampai: '',
  cabang_id: '',
}