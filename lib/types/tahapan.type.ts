import { IMeta } from './error.type';

export interface ITahapan {
    id: number;
    kode: string;
    keterangan: string;
    modifiedby: string;
    created_at: string;
    updated_at: string;
}


export interface ITahapanDetail {
    id: number;
    tahapan_id: number;
    kode: string;
    keterangan: string;
    modifiedby: string;
    created_at: string;
    updated_at: string;
    isNew?: boolean;
}

export interface IAllTahapanHeader {
    data: ITahapan[];
    pagination: IMeta;
}
export interface IAllTahapanDetail {
    data: ITahapanDetail[];
}
export const filterTahapan = {
    kode: '',
    keterangan: '',
    modifiedby: '',
    created_at: '',
    updated_at: '',
};
