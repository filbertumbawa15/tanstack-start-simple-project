import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface HeaderDataState {
  headerData: Record<string, any>; // Menyimpan objek JSON
  detailData: Record<string, any>; // Menyimpan objek JSON
  prospekBreadcrumbsData: string;
}

const initialState: HeaderDataState = {
  headerData: {},
  detailData: {},
  prospekBreadcrumbsData: "",
};

const headerData = createSlice({
  name: 'header-data',
  initialState,
  reducers: {
    setHeaderData(state, action: PayloadAction<Record<string, any>>) {
      state.headerData = action.payload; // Menyimpan objek JSON
    },
    clearHeaderData(state) {
      state.headerData = {}; // Clear openName (menutup lookup)
      state.detailData = {};
    },
    setDetailData(state, action: PayloadAction<Record<string, any>>) {
      state.detailData = action.payload; // Menyimpan objek JSON
    },
    setSelectedProspekBreadcrumbsData(state, action: PayloadAction<string>) {
      state.prospekBreadcrumbsData = action.payload;
    },
  }
});

export const { setHeaderData, clearHeaderData, setDetailData, setSelectedProspekBreadcrumbsData } = headerData.actions;
export default headerData.reducer;
