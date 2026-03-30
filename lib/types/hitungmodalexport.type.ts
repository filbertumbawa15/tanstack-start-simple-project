import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllHitungModalExport {
  data: IHitungModalExport[];
  pagination: IMeta;
}
export interface IHitungModalExport {
  id: number;
  hitungmodalheader_id: number | null;
  prospek_id: number;
  prospeknama: string;
  jenisorderan_id: number;
  jenisorderannama: string;
  tujuanmuat: string;

  container_id_export: number;
  jenisjalur_id_export: number;

  nilaiasuransiexport: number;
  premibiayaexport: string | null;
  biayaongkosexport: number | null;

  biayafreightexport: number | null;
  biayawarkatexport: number | null;
  biayaburuhexport: number | null;

  biayalainlainexport: number | null;
  persentasemarginexport: string;
  biayaasuransiexport: number | null;
  nilaimodalexport: number;
  nilaimodalsebelumppnexport: number;
  containernamaexport: string | null;
  lokasimuatexport: string | null;
  lokasimuat_id_export: number | null;
  modifiedby: string | null;

  biayakuliexport: number | null;

  statusapproval: string | null;
  nobukti: string | null;
  tglbukti: string;
  totalbiaya: number;
  nilaiprofit: number;
  kodeprospek: string | null;
  asalmuat: string | null;
  tujuanmuatnama: string | null;
  jeniscontainer: string;
  jenisjalur: string;
  statusformat: string | null;
  tglbatasedit: string | null;
  created_at: string;
  updated_at: string;
  namamarketing: string | null;

  nilaippn: number | null;
  nilaipph: number | null;
}

export interface IFilterHitungModalExport {
  statusapproval: string;
  kodeprospek: string;
  prospeknama: string;
  namamarketing: string;
  nobukti: string;
  tglbukti: string;
  nilaimodalexport: string;
  nilaimodalsebelumppnexport: string;
  nilaiprofit: string;
  totalbiaya: string;
  tujuanmuat: string;
  asalmuatnama: string;
  jeniscontainer: string;
  jenisjalur: string;
  nilaiasuransiexport: string;
  premibiayaexport: string;
  biayafreightexport: string;
  biayawarkatexport: string;
  biayaburuhexport: string;
  biayakuliexport: string;
  biayalainlainexport: string;
  persentasemarginexport: string;
  lokasimuatexport: string;
  biayaasuransiexport: string;
  modifiedby: string;
  created_at: string;
  updated_at: string;
  tgldari: string;
  tglsampai: string;
  cabang_id: string;
  tipeOrderan: string | null;
  nilaippn: string;
  nilaipph: string;
}

export const hitungmodalExportFilters = {
  statusapproval: '',
  kodeprospek: '',
  prospeknama: '',
  namamarketing: '',
  nobukti: '',
  tglbukti: '',
  nilaimodalexport: '',
  nilaimodalsebelumppnexport: '',
  nilaiprofit: '',
  totalbiaya: '',
  tujuanmuat: '',
  asalmuatnama: '',
  jeniscontainer: '',
  jenisjalur: '',
  nilaiasuransiexport: '',
  premibiayaexport: '',
  biayafreightexport: '',
  biayawarkatexport: '',
  biayaburuhexport: '',
  biayakuliexport: '',
  biayalainlainexport: '',
  persentasemarginexport: '',
  lokasimuatexport: '',
  biayaasuransiexport: '',
  modifiedby: '',
  created_at: '',
  updated_at: '',
  tgldari: '',
  tglsampai: '',
  cabang_id: '',
  tipeOrderan: '',
  nilaippn: '',
  nilaipph: '',
}