import React from 'react';
import { Input } from 'src/components/ui/input';

// 1. Definisikan tipe Props yang akan diterima dari GridCabang
interface FilterGridProps {
    globalFilters: {
        tgldari: string;
        tglsampai: string;
        search: string;
    };
    setGlobalFilters: React.Dispatch<React.SetStateAction<{
        tgldari: string;
        tglsampai: string;
        search: string;
    }>>;
}

const FilterGrid: React.FC<FilterGridProps> = ({ globalFilters, setGlobalFilters }) => {
    return (
        <div className="flex flex-wrap gap-4 w-full items-center rounded-t-sm border-b border-border bg-background-grid-header p-2">

            {/* Global Search */}
            <div className="flex flex-row items-center gap-2">
                <label className="text-primary-text text-xs font-semibold">SEARCH :</label>
                <Input
                    value={globalFilters.search}
                    onChange={(e) => setGlobalFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="h-[28px] w-[200px] rounded-sm"
                    placeholder="Cari data..."
                />
            </div>

            {/* Pemisah visual */}
            <div className="h-6 w-[1px] bg-gray-300"></div>

            {/* Filter Tanggal Dari */}
            <div className="flex flex-row items-center gap-2">
                <label className="text-primary-text text-xs font-semibold">TGL DARI :</label>
                <Input
                    type="date"
                    value={globalFilters.tgldari}
                    onChange={(e) => setGlobalFilters(prev => ({ ...prev, tgldari: e.target.value }))}
                    className="h-[28px] w-[140px] rounded-sm"
                />
            </div>

            {/* Filter Tanggal Sampai */}
            <div className="flex flex-row items-center gap-2">
                <label className="text-primary-text text-xs font-semibold">TGL SAMPAI :</label>
                <Input
                    type="date"
                    value={globalFilters.tglsampai}
                    onChange={(e) => setGlobalFilters(prev => ({ ...prev, tglsampai: e.target.value }))}
                    className="h-[28px] w-[140px] rounded-sm"
                />
            </div>

            {/* Tombol Reset Global */}
            {(globalFilters.tgldari || globalFilters.tglsampai || globalFilters.search) && (
                <button
                    onClick={() => setGlobalFilters({ tgldari: '', tglsampai: '', search: '' })}
                    className="text-xs text-red-500 hover:text-red-700 underline"
                >
                    Reset Global Filter
                </button>
            )}
        </div>
    );
};

export default FilterGrid;