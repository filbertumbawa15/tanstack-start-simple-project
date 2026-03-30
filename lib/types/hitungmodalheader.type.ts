import { IMeta } from './error.type';

export interface IAllHitungModalHeader {
  data: IHitungModalHeader[];
  pagination: IMeta;
}

export interface IHitungModalHeader {
  id?: number; // Disarankan tetap ada untuk unique key row di React
  nobukti: string;
  tglbukti: string;
  jenisorderan: string;
  asalmuat: string | null;
  tujuanmuat: string | null;
  jeniscontainer: string | null;
  totalbiaya: string | number | null;
  nilaiprofit: string | number | null;
  namashipper: string | null;
  created_at: string;
  updated_at: string;
}

export interface IFilterHitungModalHeader {
  nobukti: string;
  tglbukti: string;
  jenisorderan: string;
  asalmuat: string;
  tujuanmuat: string;
  jeniscontainer: string;
  totalbiaya: string;
  nilaiprofit: string;
  namashipper: string;
  created_at: string;
  updated_at: string;
}

export const HitungModalHeaderFilters: IFilterHitungModalHeader = {
  nobukti: '',
  tglbukti: '',
  jenisorderan: '',
  asalmuat: '',
  tujuanmuat: '',
  jeniscontainer: '',
  totalbiaya: '',
  nilaiprofit: '',
  namashipper: '',
  created_at: '',
  updated_at: '',
};