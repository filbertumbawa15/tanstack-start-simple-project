import { IMeta } from './error.type';

export interface IAllHitungModalImport {
  data: IHitungModalImport[];
  pagination: IMeta;
}

export interface IHitungModalImport {
  id: number;
  hitungmodalheader_id: number | null;
  prospek_id: number;
  prospeknama: string;
  jenisorderan_id: number;
  jenisorderannama: string;
  negaraasal: string | null;
  container_id_import: number;
  jenisjalur_id_import: number;
  nilaiasuransiimport: string | null;
  premibiayaimport: string | null;
  biayaongkosimport: number | null;
  biayaloloimport: number | null;
  biayathcimport: number | null;
  biayaburuhimport: number | null;
  biayalainlainimport: number | null;
  persentasemarginimport: string;
  biayaasuransiimport: string | null;
  nilaimodalimport: number;
  nilaimodalsebelumppnimport: number;
  containernamaimport: string | null;
  lokasibongkarimport: string | null;
  lokasibongkar_id_import: number | null;
  modifiedby: string | null;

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
  totalbiayaimport: number;
  nilaiprofitimport: number;

  // 👉 TAMBAHAN PPN & PPH
  nilaippn: number | null;
  nilaipph: number | null;
}

export interface IFilterHitungModalImport {
  statusapproval: string;
  nobukti: string;
  tglbukti: string;
  totalbiaya: string;
  nilaiprofit: string;
  kodeprospek: string;
  prospeknama: string;
  asalmuat: string;
  tujuanmuatnama: string;
  jeniscontainer: string;
  jenisjalur: string;
  nilaiasuransiimport: string;
  premibiayaimport: string;
  biayaongkosimport: string;
  biayaloloimport: string;
  biayathcimport: string;
  biayaburuhimport: string;
  biayalainlainimport: string;
  persentasemarginimport: string;
  biayaasuransiimport: string;
  nilaimodalimport: string;
  nilaimodalsebelumppnimport: string;
  lokasibongkarimport: string;
  statusformat: string;
  tglbatasedit: string;
  modifiedby: string | null;
  created_at: string;
  updated_at: string;
  namamarketing: string;
  tgldari: string;
  tglsampai: string;
  cabang_id: string;
  tipeOrderan: string | null;

  // 👉 TAMBAHAN PPN & PPH
  nilaippn: string;
  nilaipph: string;
}

export const hitungmodalImportFilters = {
  statusapproval: '',
  nobukti: '',
  tglbukti: '',
  totalbiaya: '',
  nilaiprofit: '',
  kodeprospek: '',
  prospeknama: '',
  asalmuat: '',
  tujuanmuatnama: '',
  jeniscontainer: '',
  jenisjalur: '',
  nilaiasuransiimport: '',
  premibiayaimport: '',
  biayaongkosimport: '',
  biayaloloimport: '',
  biayathcimport: '',
  biayaburuhimport: '',
  biayalainlainimport: '',
  persentasemarginimport: '',
  biayaasuransiimport: '',
  nilaimodalimport: '',
  nilaimodalsebelumppnimport: '',
  lokasibongkarimport: '',
  statusformat: '',
  tglbatasedit: '',
  modifiedby: '',
  created_at: '',
  updated_at: '',
  namamarketing: '',
  tgldari: '',
  tglsampai: '',
  cabang_id: '',
  tipeOrderan: '',

  // 👉 TAMBAHAN PPN & PPH
  nilaippn: '',
  nilaipph: '',
}