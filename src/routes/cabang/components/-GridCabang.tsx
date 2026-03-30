import React from 'react';
import 'react-data-grid/lib/styles.scss';
import DataGrid, { Column } from 'react-data-grid';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ActionButton from 'src/components/custom-ui/ActionButton';
import { FaFileExport, FaPrint } from 'react-icons/fa6';
import { ImSpinner2 } from 'react-icons/im'; // Tambahkan icon loading

// --- IMPORT TANSTACK QUERY ---
import { useQuery } from '@tanstack/react-query';
import FilterOptions from 'src/components/custom-ui/FilterOptions';
import { api } from 'lib/utils/AxiosInstance';
import { Checkbox } from 'src/components/ui/checkbox';

// 1. Definisikan tipe data baris
interface Row {
  id: number;
  kodecabang: string;
  namacabang: string;
  keterangan: string;
  statusaktif: number;
  modifiedby: string;
  created_at: string;
  updated_at: string;
}

const fetchCabangAPI = async (): Promise<Row[]> => {
  const response = await api.get('/cabang');

  console.log("Data dari Axios Instance:", response.data);

  // Jangan lupa sesuaikan path array-nya (misal: response.data.data)
  return response.data.data || response.data;
};

// 3. Definisikan Kolom
const columns: Column<Row>[] = [
  { key: 'id', name: 'NO', width: 60 },
  {
    key: 'select',
    name: '',
    width: 50,
    headerCellClass: 'column-headers',
    renderHeaderCell: () => (
      <div className="flex h-full cursor-pointer flex-col items-center gap-1">
        <div className="headers-cell h-[50%]"></div>
        <div className="flex h-[50%] w-full items-center justify-center">
          <Checkbox
            id="header-checkbox"
            className="mb-2"
          />
        </div>
      </div>
    ),
    renderCell: ({ row }: { row: Row }) => (
      <div className="flex h-full items-center justify-center">
        <Checkbox
          id={`row-checkbox-${row.id}`}
        />
      </div>
    )
  },
  { key: 'kodecabang', name: 'Kode Cabang', resizable: true },
  { key: 'namacabang', name: 'Nama Cabang', resizable: true },
  { key: 'keterangan', name: 'Keterangan', resizable: true },
  {
    key: 'statusaktif',
    name: 'Status Aktif',
    resizable: true,
    draggable: true,
    width: 150,
    headerCellClass: 'column-headers',
    renderHeaderCell: () => (
      <div className="flex h-full cursor-pointer flex-col items-center gap-1">
        <div className="headers-cell h-[50%]">
          <p className="text-sm font-normal">Status Aktif</p>
        </div>
        <div className="relative h-[50%] w-full px-1">
          {/* <FilterOptions
            endpoint="parameter"
            value="id"
            label="text"
            filterBy={{ grp: 'STATUS AKTIF', subgrp: 'STATUS AKTIF' }}
            onChange={(value) =>
             
            }
          /> */}
        </div>
      </div>
    ),
    renderCell: (props: any) => {
      const memoData = props.row.memo ? JSON.parse(props.row.memo) : null;

      if (memoData) {
        return (
          <div className="flex h-full w-full items-center justify-center py-1">
            <div
              className="m-0 flex h-fit w-fit cursor-pointer items-center justify-center p-0"
              style={{
                backgroundColor: memoData.WARNA,
                color: memoData.WARNATULISAN,
                padding: '2px 6px',
                borderRadius: '2px',
                textAlign: 'left',
                fontWeight: '600'
              }}
            >
              <p style={{ fontSize: '13px' }}>{memoData.SINGKATAN}</p>
            </div>
          </div>
        );
      }

      return <div className="text-xs text-gray-500">N/A</div>; // Tampilkan 'N/A' jika memo tidak tersedia
    }
  },
  { key: 'modifiedby', name: 'Modified By' },
  { key: 'created_at', name: 'Created At' },
  { key: 'updated_at', name: 'Updated At' },
];

const GridCabang = () => {

  // --- 4. GUNAKAN TANSTACK QUERY DI SINI ---
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['cabangList'],
    queryFn: fetchCabangAPI,
  });

  return (
    <div className={`flex h-[100%] w-full justify-center`}>
      <div className="flex h-[100%] w-full flex-col rounded-sm border border-border">

        {/* --- HEADER --- */}
        <div className="flex h-[38px] w-full flex-row items-center rounded-t-sm border-b border-border bg-background-grid-header px-2">
          <label htmlFor="" className="text-primary-text text-xs">
            SEARCH :
          </label>
          <div className="relative flex w-[200px] flex-row items-center">
            <Input
              className="m-2 h-[28px] w-[200px] rounded-sm"
              placeholder="Type to search..."
            />
          </div>
        </div>

        <DataGrid
          columns={columns}
          rows={data ?? []}
          rowHeight={30}
          headerRowHeight={70}
          className={'rdg-light fill-grid h-[450px]'}
          renderers={{
            noRowsFallback: (
              <div className="flex h-full w-full items-center justify-center bg-gray-50/50">
                {isLoading ? (
                  <div className="flex items-center gap-2 text-blue-600">
                    <ImSpinner2 className="animate-spin text-2xl" />
                    <span className="text-sm font-medium">Memuat data dari server...</span>
                  </div>
                ) : isError ? (
                  <div className="text-sm font-medium text-red-500">
                    Gagal memuat data: {error instanceof Error ? error.message : 'Error API'}
                  </div>
                ) : (
                  <div className="text-sm text-gray-500">
                    Tidak ada data cabang yang ditemukan.
                  </div>
                )}
              </div>
            )
          }}
        />

        {/* --- FOOTER ACTION BUTTON --- */}
        <div className="flex flex-row justify-between border border-x-0 border-b-0 border-border bg-background-grid-header p-2">
          <ActionButton
            module="cabang"
            dropdownMenus={[
              {
                label: 'Report',
                icon: <FaPrint />,
                className: 'bg-cyan-500 hover:bg-cyan-700',
                actions: [
                  { label: 'REPORT ALL', onClick: () => { }, className: 'bg-cyan-500 hover:bg-cyan-700' },
                  { label: 'REPORT BY SELECT', onClick: () => { }, className: 'bg-cyan-500 hover:bg-cyan-700' }
                ]
              },
              {
                label: 'Export',
                icon: <FaFileExport />,
                className: 'bg-green-600 hover:bg-green-700',
                actions: [
                  { label: 'EXPORT ALL', onClick: () => { }, className: 'bg-green-600 hover:bg-green-700' },
                  { label: 'EXPORT BY SELECT', onClick: () => { }, className: 'bg-green-600 hover:bg-green-700' }
                ]
              }
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default GridCabang;