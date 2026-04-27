import { toolDefinition } from '@tanstack/ai'
import { kegiatanFilters } from '../types/kegiatan.type' // Import objek konstanta Anda

// 1. BUAT PROPERTIES SECARA DINAMIS (Membaca dari kegiatanFilters)
const dynamicFilterProperties: Record<string, any> = {};

// Looping semua keys yang ada di kegiatanFilters (namashipper, nobukti, dll)
Object.keys(kegiatanFilters).forEach((key) => {
    dynamicFilterProperties[key] = { type: "string" };
});

// 2. TIMPA DESKRIPSI SPESIFIK (Agar AI lebih pintar di kolom tertentu)
// Kita hanya perlu mendefinisikan kolom yang butuh penjelasan khusus ke AI
dynamicFilterProperties['tgldari'] = {
    type: "string",
    description: "Tanggal awal pencarian. Format wajib: DD-MM-YYYY"
};
dynamicFilterProperties['tglsampai'] = {
    type: "string",
    description: "Tanggal akhir pencarian. Format wajib: DD-MM-YYYY"
};

// 3. MASUKKAN KE SKEMA UTAMA
const omniKegiatanSchema = {
    type: "object",
    properties: {
        search: {
            type: "string",
            description: "Gunakan untuk pencarian teks global (nama, keterangan, dll)."
        },
        filters: {
            type: "object",
            description: "Filter spesifik untuk tabel Kegiatan Prospek.",
            // 👇 Masukkan properti yang sudah di-generate otomatis di sini
            properties: dynamicFilterProperties
        },
        sort: {
            type: "object",
            properties: {
                sortBy: { type: "string", description: "Nama kolom dari tabel" },
                sortDirection: { type: "string", enum: ["asc", "desc"] }
            }
        }
    },
    parse: (val: any) => val,
    safeParse: (val: any) => ({ success: true, data: val })
} as any;

export const controlKegiatanGridDef = toolDefinition({
    name: 'controlKegiatanGrid',
    description: 'Gunakan HANYA jika pengguna ingin memfilter, mencari, atau mengurutkan data di tabel KEGIATAN PROSPEK.',
    inputSchema: omniKegiatanSchema,
    outputSchema: { type: "string", parse: (val: any) => val, safeParse: (val: any) => ({ success: true, data: val }) } as any,
})