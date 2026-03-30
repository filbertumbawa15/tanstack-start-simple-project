import { useRef } from 'react';
import { IMeta } from './error.type';
import { string } from 'zod';

export interface IAllHitungModal {
  data: IHitungModal[];
  pagination: IMeta;
}
export interface IHitungModal {
  id: number;
  nobukti: string | null;
  tglbukti: string;
  prospek_id: number;
  prospeknama: string;
  jenisorderan_id: number;
  jenisorderannama?: string;
  asalmuat_id: number;
  asalmuat: string;
  tujuanmuat_id: number;
  tujuanmuat: string;
  container_id: number;
  jeniscontainer?: string;
  nilaiasuransi: number | null;
  premibiaya: number | null;
  biayafreight: number | null;
  biayaLss: number | null;
  biayakawalmuat: number | null;
  biayaMuat: number | null;
  biayakawalbongkar: number | null;
  biayabongkar: number | null;
  biayalainlain: number | null;
  persentasemargin: number;

  lokasimuat: string | null;
  biayaongkosmuat: number | null;
  keteranganmuat: string | null;
  biayaoppmuat: number | null;
  biayalolomuat: number | null;

  lokasibongkar: string | null;
  biayaongkosbongkar: number | null;
  keteranganbongkar: string | null;
  biayaoppbongkar: number | null;
  biayalolobongkar: number | null;

  profit: number | null;
  nilaippn: string;
  nilaipph: string;
  biayaasuransi: number | null;

  totalbiaya: number;
  nilaiprofit: number;

  nilaimodal: number

  modifiedby: string | null;
  created_at: string;
  updated_at: string;

  statusapproval: string | null;
  namamarketing: string | null;
  kodeprospek: string | null;
  tglbatasedit: string | null;

  biayatukardo: number | null;
  biayakantor: number | null;
  biayarefund: number | null;
  biayatusla: number | null;

  nilaimodalsebelumppn: number | null;
}

export interface IFilterHitungModal {
  statusapproval: string;
  kodeprospek: string;
  prospeknama: string;
  namamarketing: string;
  nobukti: string;
  tglbukti: string;
  nilaimodal: string;
  nilaiprofit: string;
  totalbiaya: string;
  asalmuat: string;
  tujuanmuat: string;
  jeniscontainer: string;
  nilaiasuransi: string;
  premibiaya: string;
  biayafreight: string;
  biayaLss: string;
  biayakawalmuat: string;
  biayaMuat: string;
  biayakawalbongkar: string;
  biayabongkar: string;
  biayalainlain: string;
  persentasemargin: string;
  lokasimuat: string;
  biayaongkosmuat: string;
  keteranganmuat: string;
  biayaoppmuat: string;
  biayalolomuat: string;
  lokasibongkar: string;
  biayaongkosbongkar: string;
  keteranganbongkar: string;
  biayaoppbongkar: string;
  biayalolobongkar: string;
  profit: string;
  nilaippn: string;
  nilaipph: string;
  biayaasuransi: string;
  modifiedby: string;
  created_at: string;
  updated_at: string;
  tgldari: string;
  tglsampai: string;
  cabang_id: string;
  tipeOrderan: string | null;
  nilaimodalsebelumppn: string;
}

export const hitungmodalFilters = {
  statusapproval: '',
  kodeprospek: '',
  prospeknama: '',
  namamarketing: '',
  nobukti: '',
  tglbukti: '',
  nilaimodal: '',
  nilaiprofit: '',
  totalbiaya: '',
  asalmuat: '',
  tujuanmuat: '',
  jeniscontainer: '',
  nilaiasuransi: '',
  premibiaya: '',
  biayafreight: '',
  biayaLss: '',
  biayakawalmuat: '',
  biayaMuat: '',
  biayakawalbongkar: '',
  biayabongkar: '',
  biayalainlain: '',
  persentasemargin: '',
  lokasimuat: '',
  biayaongkosmuat: '',
  keteranganmuat: '',
  biayaoppmuat: '',
  biayalolomuat: '',
  lokasibongkar: '',
  biayaongkosbongkar: '',
  keteranganbongkar: '',
  biayaoppbongkar: '',
  biayalolobongkar: '',
  profit: '',
  nilaippn: '',
  nilaipph: '',
  biayaasuransi: '',
  modifiedby: '',
  created_at: '',
  updated_at: '',
  tgldari: '',
  tglsampai: '',
  cabang_id: '',
  tipeOrderan: '',
  nilaimodalsebelumppn: '',
}