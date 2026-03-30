import { IMeta } from './error.type';

export interface IAllProspek {
  data: IProspek[];
  pagination: IMeta;
}
export interface IProspek {
  nomor: number;
  inisial: number;
  inisial_text: string;
  asalprospek: number;
  asalprospek_text: string;
  id: number;
  shipper_id: number;
  jenisshipper: number;
  jenisshipper_text?: string;
  statusapprovalkacab: string;
  statusaktif: number;
  statusaktif_text?: string;
  statusapprovalradius: string;
  kodeprospek: string;
  namashipper: string;
  namamarketing: string;
  kodemarketing: string;
  alamat: string;
  cabang: string;
  cabang_id: number;
  notelp: string;
  nohp: string;
  nowhatsapp: string;
  email: string;
  contactperson: string;
  notelp_contactperson: string;
  namaasalprospek: string;
  keteranganlainnya: string;
  modifiedby: string;
  created_at: string;
  updated_at: string;
}

export interface IFilterProspek {
  jenisshipper?: string;
  statusapprovaldeletetransaksi?: string;
  statusaktif?: string;
  statusapprovalkacab?: string;
  status?: string;
  modifiedby?: string;
  created_at?: string;
  updated_at?: string;
  kodeprospek?: string;
  namashipper?: string;
  namamarketing?: string;
  kodemarketing?: string;
  namamarketinglama?: string;
  kodemarketinglama?: string;
  alamat?: string;
  cabang?: string;
  notelp?: string;
  nohp?: string;
  nowhatsapp?: string;
  email?: string;
  contactperson?: string;
  notelp_contactperson?: string;
  namaasalprospek?: string;
  keteranganlainnya?: string;
  statusapprovalradius?: string;
  tgldari?: string;
  tglsampai?: string;
  statustanparange?: string;
  statushistoryprospek?: string;
  cabang_id?: string;
  text?: string;
  jumlah_hari?: string;
  lastkegiatan?: string;
}

export const prospekFilters = {
  jenisshipper: '',
  statusapprovalkacab: '',
  status: '',
  modifiedby: '',
  created_at: '',
  updated_at: '',
  kodeprospek: '',
  namashipper: '',
  namamarketing: '',
  kodemarketing: '',
  alamat: '',
  cabang: '',
  notelp: '',
  nohp: '',
  nowhatsapp: '',
  email: '',
  contactperson: '',
  notelp_contactperson: '',
  namaasalprospek: '',
  keteranganlainnya: '',
  statusapprovalradius: '',
  tgldari: '',
  tglsampai: '',
  statustanparange: '',
  statushistoryprospek: '',
  cabang_id: '',
  statusaktif: '',
  text: '',
  name: '',
  jumlah_hari: '',
  lastkegiatan: '',
}


export interface IAllHistoryProspek {
  data: IHistoryProspek[];
  pagination: IMeta;
}
export interface IHistoryProspek {
  id: number;
  namamarketingbaru: string;
  kodemarketingbaru: string;
  namamarketinglama: string;
  kodemarketinglama: string;
  created_at: string;
  updated_at: string;
}
export interface IFilterHistoryProspek {
  namamarketingbaru: string;
  kodemarketingbaru: string;
  namamarketinglama: string;
  kodemarketinglama: string;
  created_at: string;
  updated_at: string;
}

export const historyprospekFilters = {
  namamarketingbaru: "",
  kodemarketingbaru: "",
  namamarketinglama: "",
  kodemarketinglama: "",
  created_at: "",
  updated_at: "",
}