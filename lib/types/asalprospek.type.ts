import { IMeta } from './error.type';

export interface IAllAsalProspek {
  data: IAsalProspek[];
  pagination: IMeta;
}
export interface IAsalProspek {
  id: number;
  namaasalprospek: string;
  statusaktif: number; // Assuming this is the ID from parameter table
  statusaktif_text: string; // The text representation from parameter table
  modifiedby: string;
  created_at: string;
  updated_at: string;
}