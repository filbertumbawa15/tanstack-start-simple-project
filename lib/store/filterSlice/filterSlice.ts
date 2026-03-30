import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  selectedMonthDate: string;
  selectedMonthDate2: string;
  selectedDate: string;
  selectedDate2: string;
  selectedKaryawan1: string;
  selectedKaryawan2: string;
  selectedYear: string;
  selectedOrderan: string;
  selectedCabang: string,
  selectedMarketing: string,
  selectedStatusBenar: string;
  selectedStatusHistoryProspek: string;
  selectedStatusHistoryProspekNama: string;
  onReload: boolean; // Add the new onReload property here
}

const initialState: FilterState = {
  selectedMonthDate: '',
  selectedMonthDate2: '',
  selectedDate: '',
  selectedDate2: '',
  selectedKaryawan1: '',
  selectedKaryawan2: '',
  selectedYear: '',
  selectedOrderan: '',
  selectedCabang: '',
  selectedMarketing: '',
  selectedStatusBenar: '',
  selectedStatusHistoryProspek: '',
  selectedStatusHistoryProspekNama: '',
  onReload: false // Initialize the onReload with default value false
};

const filterSlice = createSlice({
  name: 'filter', // Name of the slice
  initialState,
  reducers: {
    setSelectedMonthDate(state, action: PayloadAction<string>) {
      state.selectedMonthDate = action.payload;
    },
    setSelectedMonthDate2(state, action: PayloadAction<string>) {
      state.selectedMonthDate2 = action.payload;
    },
    setSelectedDate(state, action: PayloadAction<string>) {
      state.selectedDate = action.payload;
    },
    setSelectedDate2(state, action: PayloadAction<string>) {
      state.selectedDate2 = action.payload;
    },
    setSelectedYear(state, action: PayloadAction<string>) {
      state.selectedYear = action.payload;
    },
    setSelectedKaryawan1(state, action: PayloadAction<string>) {
      state.selectedKaryawan1 = action.payload;
    },
    setSelectedKaryawan2(state, action: PayloadAction<string>) {
      state.selectedKaryawan2 = action.payload;
    },
    setSelectedOrderan(state, action: PayloadAction<string>) {
      state.selectedOrderan = action.payload;
    },
    setSelectedCabang(state, action: PayloadAction<string>) {
      state.selectedCabang = action.payload;
    },
    setSelectedMarketing(state, action: PayloadAction<string>) {
      state.selectedMarketing = action.payload;
    },
    setSelectedStatusBenar(state, action: PayloadAction<string>) {
      state.selectedStatusBenar = action.payload;
    },
    setSelectedStatusHistoryProspek(state, action: PayloadAction<string>) {
      state.selectedStatusHistoryProspek = action.payload;
    },
    setSelectedStatusHistoryProspekNama(state, action: PayloadAction<string>) {
      state.selectedStatusHistoryProspekNama = action.payload;
    },
    setOnReload(state, action: PayloadAction<boolean>) {
      state.onReload = action.payload; // Handle the onReload state
    },
    clearFilter(state) {
      state.selectedMonthDate = '';
      state.selectedMonthDate2 = '';
      state.selectedDate = '';
      state.selectedDate2 = '';
      state.selectedKaryawan1 = '';
      state.selectedKaryawan2 = '';
      state.selectedOrderan = '';
      state.selectedCabang = '';
      state.selectedMarketing = '';
      state.selectedStatusBenar = '';
      state.selectedStatusHistoryProspek = '';
      state.selectedStatusHistoryProspekNama = '';
      state.onReload = false; // Reset onReload when clearing filters
    },
    clearOnReload(state) {
      state.onReload = false; // Reset onReload when clearing filters
    }
  }
});

export const {
  setSelectedMonthDate,
  setSelectedMonthDate2,
  setSelectedDate,
  setSelectedDate2,
  setSelectedYear,
  setSelectedKaryawan1,
  setSelectedKaryawan2,
  setSelectedOrderan,
  setSelectedCabang,
  setSelectedMarketing,
  setSelectedStatusBenar,
  setSelectedStatusHistoryProspek,
  setSelectedStatusHistoryProspekNama,
  setOnReload, // Export the action to update onReload
  clearFilter,
  clearOnReload
} = filterSlice.actions;

export default filterSlice.reducer;
