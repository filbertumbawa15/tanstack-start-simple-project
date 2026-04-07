'use client';
import React, { useEffect, useState } from 'react';
// HAPUS SEMUA IMPORT REDUX
// import { useDispatch, useSelector } from 'react-redux'; 

// IMPORT TANSTACK STORE & QUERY
import { useStore } from '@tanstack/react-store';
import { useQueryClient } from '@tanstack/react-query';

import { IoMdRefresh } from 'react-icons/io';
import InputDatePicker from 'src/components/custom-ui/InputDatePicker';
import { Button } from 'src/components/ui/button';
import { filterStore } from 'src/lib/store/filterStore';

const FilterGrid = () => {
    // 1. Gantikan useDispatch/useSelector dengan useStore
    const filters = useStore(filterStore, (state) => state);

    // 2. Ambil queryClient untuk tombol Reload
    const queryClient = useQueryClient();

    const [popOverTglDari, setPopOverTglDari] = useState<boolean>(false);
    const [popOverTgl, setPopOverTgl] = useState<boolean>(false);

    // --- LOGIKA SET DEFAULT TANGGAL ---
    useEffect(() => {
        const now = new Date();
        const fmt = (date: Date) =>
            `${String(date.getDate()).padStart(2, '0')}-${String(
                date.getMonth() + 1
            ).padStart(2, '0')}-${date.getFullYear()}`;

        const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        // Mengubah state di TanStack Store
        filterStore.setState((state) => ({
            ...state,
            tgldari: fmt(firstOfMonth),
            tglsampai: fmt(lastOfMonth),
        }));
    }, []);

    // --- HANDLER TANGGAL ---
    const handleDateChange1 = (e: React.ChangeEvent<HTMLInputElement>) => {
        filterStore.setState((state) => ({ ...state, tgldari: e.target.value }));
    };
    const handleDateChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
        filterStore.setState((state) => ({ ...state, tglsampai: e.target.value }));
    };

    const handleCalendarSelect1 = (value: Date | undefined) => {
        filterStore.setState((state) => ({ ...state, tgldari: value ? String(value) : '' }));
        setPopOverTglDari(false);
    };
    const handleCalendarSelect2 = (value: Date | undefined) => {
        filterStore.setState((state) => ({ ...state, tglsampai: value ? String(value) : '' }));
        setPopOverTgl(false);
    };

    // --- HANDLER RELOAD (Super Clean!) ---
    const onSubmit = () => {
        filterStore.setState((state) => ({ ...state, onReload: true }));
        queryClient.invalidateQueries({ queryKey: ['cabangList'] });
    };

    const lookupPropsCabang = [
        {
            columns: [{ key: 'namacabang', name: 'NAMA CABANG' }],
            dataToPost: 'id',
            lookupLabel: 'LOOKUP CABANG',
            selectedRequired: false,
            endpoint: 'cabang',
            singleColumn: true,
            dataSortBy: 'namacabang',
            dataSortDirection: 'asc',
            pageSize: 20,
            showOnButton: true,
            postData: 'namacabang'
        }
    ];

    return (
        <div className={`flex h-[100%] w-full justify-center`}>
            <div className="flex h-[100%]  w-full flex-col rounded-sm border border-border bg-background-grid-header">
                <div className="flex h-[30px] w-full flex-row items-center rounded-t-sm border-b border-border px-2" />
                <div className="bg-background-header p-4">
                    <div className="flex w-full flex-col items-center justify-between lg:flex-row">

                        <label className="text-primary-text w-full text-sm font-bold lg:w-[20%]">
                            periode:<span style={{ color: 'red', marginLeft: '4px' }}>*</span>
                        </label>

                        <div className="relative w-full lg:w-[30%]">
                            <InputDatePicker
                                value={filters.tgldari} // Ambil dari TanStack Store
                                showCalendar
                                onChange={handleDateChange1}
                                onSelect={handleCalendarSelect1}
                            />
                        </div>

                        <div className="flex w-[20%] items-center justify-center">
                            <p className="text-primary-text text-center text-sm font-bold">S/D</p>
                        </div>

                        <div className="relative w-full lg:w-[30%]">
                            <InputDatePicker
                                value={filters.tglsampai} // Ambil dari TanStack Store
                                showCalendar
                                onChange={handleDateChange2}
                                onSelect={handleCalendarSelect2}
                            />
                        </div>

                    </div>
                    <Button
                        variant="default"
                        className="mt-2 flex flex-row items-center justify-center"
                        onClick={onSubmit}
                    >
                        <IoMdRefresh />
                        <p style={{ fontSize: 12 }} className="font-normal">Reload</p>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default FilterGrid;