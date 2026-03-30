import { IMeta } from './error.type';

export interface IAllListProspekPerMarketing {
  data: IListProspekPerMarketing[];
  pagination: IMeta;
}
export interface IListProspekPerMarketing {
  id: number;
  kodemarketing: string;
  namamarketing: string;
}

export interface IFilterListProspekPerMarketing {
  kodemarketing: string;
  namamarketing: string;
  cabang_id?: string;
}

export const listprospekpermarketingFilters = {
  kodemarketing: '',
  namamarketing: '',
  cabang_id: '',
}