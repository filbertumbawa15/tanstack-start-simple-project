// src/store/prospekSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface IProspek {
  inisial_id: number;
  inisial_text: string;
  asalprospek_id: number;
  asalprospek_text: string;
  id: number;
  shipper_id: number;
  jenisshipper: number;
  jenisshipper_id: number;
  jenisshipper_text?: string;
  statusapprovalkacab: string;
  statusapprovalkacab_id: string;
  statusaktif: number;
  statusaktif_id: number;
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

interface ProspekState {
  value: IProspek | null;
}

const initialState: ProspekState = {
  value: null
};

export const prospekSlice = createSlice({
  name: 'prospek',
  initialState,
  reducers: {
    setProspek: (state, action: PayloadAction<IProspek>) => {
      state.value = action.payload;
    },
    resetProspek: (state) => {
      state.value = null;
    }
  }
});

// Export actions
export const { setProspek, resetProspek } = prospekSlice.actions;

// Export reducer
export default prospekSlice.reducer;