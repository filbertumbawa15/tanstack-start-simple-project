import { useRef } from 'react';
import { string } from 'zod';
import { IMeta } from './error.type';

export interface IAllKegiatan {
    data: IKegiatan[];
    pagination: IMeta;
}
export interface IKegiatan {
    id: number;
    kunjungan_id: number | null;
    tgl: string;
    shipper_id: number | null;
    shipperemkl_id: number | null;
    prospek_id: number | null;
    namashipper: string | null;
    bagiandetail_id: number | null;
    statusmobile: string | null;
    bagiandetailnama: string;
    invoicenobukti: string | null;
    piutanginvoice: string | null;
    tglcetakinvoice: string | null;
    top: string | null;
    nominalinvoice: number | null;
    shippernoorderdetail_id: number | null;
    shippernoorderdetailnama: string | null;
    statusapproval: string | null;
    nobukti: string | null;
    namamarketing: string | null;
    keterangantahapan: string | null;
    keterangan: string | null;
    namacabang: string | null;
    modifiedby: string | null;
    lasupdatenoorder: string | null;
    jamkunjungan: string | null;
    penawaran_nobukti: string | null;
    alamatkunjungan: string | null;
    kordinatlokasikunjungan: string | null;
    invoice_nobukti: string | null;
    invoice_tglcetak: string | null;
    invoice_piutang: string | null;
    invoice_top: string | null;
    invoice_nominal: number | null;
    lampiran: any;
    lampiran_json: any;
    updated_at: string | null;
    tujuanvisit_id: number | null;
    tujuanvisittext: string | null;
    statustercapai: number | null;
    statustercapaitext: string | null;

    kendalakunjungan: string | null;
    informasikunjungan: string | null;
    angkadibahas: string | null;

    status_historydormant: string;
}

export interface IFilterKegiatan {
    statusapproval: string
    nobukti: string;
    namashipper: string;
    namamarketing: string;
    keterangantahapan: string;
    keterangan: string;
    namacabang: string;
    modifiedby: string;
    tgl: string;
    lasupdatenoorder: string;
    jamkunjungan: string;
    penawaran_nobukti: string;
    alamatkunjungan: string;
    kordinatlokasikunjungan: string;
    invoice_nobukti: string;
    invoice_tglcetak: string;
    invoice_piutang: string;
    invoice_top: string;
    invoice_nominal: string;
    lampiran: string;
    created_at: string;
    updated_at: string;
    tgldari: string;
    tglsampai: string;
    cabang_id: string;
    marketing_id: string;
    tujuanvisit: string;
    statustercapai: string;
    kendalakunjungan: string;
    informasikunjungan: string;
    angkadibahas: string;
    status_historydormant: string;
}

export const kegiatanFilters = {
    statusapproval: '',
    nobukti: '',
    namashipper: '',
    namamarketing: '',
    keterangantahapan: '',
    keterangan: '',
    namacabang: '',
    modifiedby: '',
    tgl: '',
    lasupdatenoorder: '',
    jamkunjungan: '',
    penawaran_nobukti: '',
    alamatkunjungan: '',
    kordinatlokasikunjungan: '',
    invoice_nobukti: '',
    invoice_tglcetak: '',
    invoice_piutang: '',
    invoice_top: '',
    invoice_nominal: '',
    lampiran: '',
    created_at: '',
    updated_at: '',
    tgldari: '',
    tglsampai: '',
    cabang_id: '',
    marketing_id: '',
    tujuanvisit: '',
    statustercapai: '',
    kendalakunjungan: '',
    informasikunjungan: '',
    angkadibahas: '',
    status_historydormant: '',
}





export interface IAllKegiatanGroupByShipper {
    data: IKegiatanGroupByShipper[];
    pagination: IMeta;
}
export interface IKegiatanGroupByShipper {
    id: number;
    namashipper: string | null;
    kodeprospek: string | null;
    prospek_id: number | null;
}

export interface IFilterKegiatanGroupByShipper {
    namashipper: string
    kodeprospek: string;
}

export const kegiatanGroupByShipperFilters = {
    namashipper: "",
    kodeprospek: "",
}