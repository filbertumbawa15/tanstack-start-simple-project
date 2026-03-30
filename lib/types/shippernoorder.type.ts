import { IMeta } from './error.type';

export interface IShipperNoOrder {
    id: number;
    email: string;
    emailkacab: string;
    keterangan: string;
    lastupdate: string;
    namamarketing: string;
    statusapprovaledit: string;
    modifiedby: string;
    created_at: string;
    updated_at: string;
}


export interface IShipperNoOrderDetail {
    id: number;
    hari: string;
    keterangan: string;
    lastjob: string;
    lastorder: string;
    lastupdate: string;
    modifiedby: string;
    shipper: string;
    tujuankapal: string;
}

export interface IAllShipperNoOrder {
    data: IShipperNoOrder[];
    pagination: IMeta;
}
export interface IAllShipperNoOrderDetail {
    data: IShipperNoOrderDetail[];
}
export const filterShipperNoOrder = {
    email: '',
    emailkacab: '',
    keterangan: '',
    lastupdate: '',
    namamarketing: '',
    statusapprovaledit: '',
    modifiedby: '',
    created_at: '',
    updated_at: '',
    tgldari: '',
    tglsampai: '',
};
