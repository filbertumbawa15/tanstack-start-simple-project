import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllPenawaranharga {
  data: IPenawaranHarga[];
  pagination: IMeta;
}
export interface IPenawaranHarga {
  id: number;
  tglbukti: string;

  // Relasi Prospek / Shipper
  prospek_id: string;
  prospeknama: string;
  shipper_id: number | null;
  shippernama: string | null;

  // Jenis Orderan
  jenisorderan_id: string;
  jenisorderan: string;

  // Kondisi Asuransi
  statustanpaasuransi: string | null;
  statustanpaasuransi_text: string | null;
  statustanpaasuransi_id: string | null;
  tanpaasuransinama: string | null;
  statustampilasuransi: string | null;
  statustampilasuransi_text: string | null;
  statustampilasuransi_id: string | null;
  tampilasuransinama: string | null;

  // Biaya Group
  biayagroupinclude: string[]; // multiple select
  biayagroupexclude: string[]; // multiple select

  // Informasi Order
  comodity: string | null;
  jenismuatan: string | null;
  contactperson: string | null;
  keteranganorderan: string | null;
  note: string | null;

  // Rekening Bank
  namabank: string | null;
  bank: string | null;
  norekening: string | null;

  // Asuransi
  keterangannilaiasuransi: string | null;

  // Pembayaran
  pembayaran_id: string;
  pembayarannama: string | null;
  jumlahtop: string | null; // (jika pembayaran TOP)
  dp1: string | null;       // (jika pembayaran DP)
  dp2: string | null;
  dp3: string | null;

  // Lampiran
  lampiran: string | null; // nama file / url

  // Audit Trail
  created_at: string;
  updated_at: string;
  modifiedby: string | null;

  // Status
  statusapproval: string | null;

  tonase20feet: string;
  tonase40feet: string;
  statusppn: string | null;
  statusppn_text: string | null;
}

export interface IPenawaranHargaDetail {
  id_detail: number | null;
  hitungmodal_nobukti_detail: string | null;
  asalmuat_detail: string | null;
  tujuanmuat_detail: string | null;
  nilaimodal_detail: string | null;
}


export interface IFilterPenawaranHarga {
  statusapproval: string;
  statustanpaasuransi: string;
  statustampilasuransi: string;
  statusapprovaledit: string;
  statuscetak: string;
  kodeprospek: string;
  namashipper: string;
  kodeshipper: string;

  // Bukti / Dokumen
  nobukti: string;
  fileasuransishipper: string;
  nobukti_html: string;

  // Informasi Orderan
  tglbukti: string; // ISO date
  jenisorderan: string;
  jenismuatan: string;
  keteranganorderan: string;
  note: string;

  // Marketing
  namamarketing: string;
  telpmarketing: string;
  emailmarketing: string;

  // Shipper Contact
  contactperson: string;

  // Bank / Pembayaran
  namabank: string;
  bank: string;
  norekening: string;
  keterangannilaiasuransi: string;
  pembayarannama: string;
  jumlahtop: string;
  dp1: string;
  dp2: string;
  dp3: string;

  // Audit
  tglbatasedit: string;
  created_at: string;
  updated_at: string;
  tgldari: string;
  tglsampai: string;
}

export const penawaranHargaFilters = {
  statusapproval: '',
  statustanpaasuransi: '',
  statustampilasuransi: '',
  statusapprovaledit: '',
  statuscetak: '',
  kodeprospek: '',
  namashipper: '',
  kodeshipper: '',

  // Bukti / Dokumen
  nobukti: '',
  fileasuransishipper: '',
  nobukti_html: '',

  // Informasi Orderan
  tglbukti: '',
  jenisorderan: '',
  jenismuatan: '',
  keteranganorderan: '',
  note: '',

  // Marketing
  namamarketing: '',
  telpmarketing: '',
  emailmarketing: '',

  // Shipper Contact
  contactperson: '',

  // Bank / Pembayaran
  namabank: '',
  bank: '',
  norekening: '',
  keterangannilaiasuransi: '',
  pembayarannama: '',
  jumlahtop: '',
  dp1: '',
  dp2: '',
  dp3: '',

  // Audit
  tglbatasedit: '',
  created_at: '',
  updated_at: '',

  tgldari: '',
  tglsampai: '',
}