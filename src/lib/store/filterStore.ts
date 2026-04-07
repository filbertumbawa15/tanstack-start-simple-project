import { Store } from '@tanstack/store';

// 1. Definisikan tipe data state
export interface FilterState {
    tgldari: string;
    tglsampai: string;
    cabang_id: string;
    search: string;
    onReload: boolean;
}

// 2. Buat brankas/store-nya dengan nilai awal (initial state)
export const filterStore = new Store<FilterState>({
    tgldari: '',
    tglsampai: '',
    cabang_id: '',
    search: '',
    onReload: false,
});