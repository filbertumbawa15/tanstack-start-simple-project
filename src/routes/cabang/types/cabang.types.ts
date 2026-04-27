
export interface Cabang {
  id: number;
  kodecabang: string;
  namacabang: string;
  statusaktif: number;
  statusaktif_nama: string;
  keterangan: string;
  modifiedby: string;
  created_at: string;
  updated_at: string;
  memo?: string;
}

export interface IErrorResponse {
  message: string;
  errors: Record<string, string[]>;
  statusCode: number;
}

// // 1. Definisikan tipe data baris
// interface Row {
//   id: number;
//   kodecabang: string;
//   namacabang: string;
//   keterangan: string;
//   statusaktif: number;
//   modifiedby: string;
//   created_at: string;
//   updated_at: string;
// }

export const filterCabang = {
  kodecabang: '',
  namacabang: '',
  statusaktif_text: '',
  keterangan: '',
  modifiedby: '',
  created_at: '',
  updated_at: ''
};