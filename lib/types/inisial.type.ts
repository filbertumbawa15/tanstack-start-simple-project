import { IMeta } from './error.type';

export interface IAllInisial {
  data: IInisial[];
  pagination: IMeta;
}
export interface IInisial {
  id: number;
  keterangan: string;
  statusaktif: number | null;
  statusaktif_id: number | null;
  statusaktif_text?: string | null;
  jenisshipper: number | null;
  jenisshipper_id: number | null;
  jenisshipper_text?: string | null;
  modifiedby: string;
  created_at: string;
  updated_at: string;
}