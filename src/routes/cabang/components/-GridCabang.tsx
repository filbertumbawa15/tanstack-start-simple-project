import React, { useMemo, useRef, useState } from 'react';
import 'react-data-grid/lib/styles.scss'; // pastikan tetap .css
import DataGrid, { Column } from 'react-data-grid';
import ActionButton from 'src/components/custom-ui/ActionButton';
import { FaFileExport, FaPrint } from 'react-icons/fa6';
import { ImSpinner2 } from 'react-icons/im';
import { Checkbox } from 'src/components/ui/checkbox';

// --- IMPORT TANSTACK QUERY & KOMPONEN CUSTOM ---
import { useQuery, useQueryClient } from '@tanstack/react-query';
import FilterOptions from 'src/components/custom-ui/FilterOptions';
import FilterInput from 'src/components/custom-ui/FilterInput';
import { api } from 'lib/utils/AxiosInstance';
import { Input } from 'src/components/ui/input';
import { FaTimes } from 'react-icons/fa';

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
  memo?: string;
}

const fetchCabangAPI = async (filters: any, signal: AbortSignal): Promise<Row[]> => {
  signal.addEventListener('abort', () => {
    console.log('🛑 BOOM! Request dibatalkan oleh TanStack Query!');
  });
  const response = await api.get('/cabang', {
    params: filters,
    signal: signal
  });
  return response.data.data || response.data;
};

const GridCabang = () => {
  const queryClient = useQueryClient();
  const inputColRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const [columnFilters, setColumnFilters] = useState({
    kodecabang: '',
    namacabang: '',
    keterangan: '',
    statusaktif: '',
    modifiedby: ''
  });

  const [debouncedFilters, setDebouncedFilters] = useState(columnFilters);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(columnFilters);
    }, 500);

    return () => clearTimeout(timer);
  }, [columnFilters]);

  const handleColumnFilterChange = (colKey: keyof typeof columnFilters, value: string) => {
    queryClient.cancelQueries({ queryKey: ['cabangList'] });
    setColumnFilters((prev) => ({ ...prev, [colKey]: value }));
    setTimeout(() => {
      const inputElement = inputColRefs.current[colKey];
      if (inputElement) inputElement.focus();
    }, 50);
  };

  // Logika untuk tombol "Clear (X)" pada FilterInput
  const handleClearColumnFilter = (colKey: keyof typeof columnFilters) => {
    queryClient.cancelQueries({ queryKey: ['cabangList'] });
    setColumnFilters((prev) => ({ ...prev, [colKey]: '' }));
  };

  // --- 4. TANSTACK QUERY (Server-Side Filtering) ---
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['cabangList', debouncedFilters],
    queryFn: ({ signal }) => fetchCabangAPI(debouncedFilters, signal),
  });

  // --- DEFINISI KOLOM ---
  const columns = useMemo((): Column<Row>[] => [
    {
      key: 'id', name: 'NO', width: 60,
      renderHeaderCell: () => (
        <div className="flex h-full flex-col items-center gap-1">
          <div className="headers-cell h-[50%] items-center justify-center text-center">
            <p className="text-sm font-normal">No.</p>
          </div>
          <div
            className="flex h-[50%] w-full cursor-pointer items-center justify-center"
            onClick={() => {
              // Tombol Reset Semua Filter
              setColumnFilters({
                kodecabang: '',
                namacabang: '',
                keterangan: '',
                statusaktif: '',
                modifiedby: ''
              });
            }}
          >
            <FaTimes className="bg-red-500 text-white" />
          </div>
        </div>
      ),
    },
    {
      key: 'select',
      name: '',
      width: 50,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full cursor-pointer flex-col items-center gap-1">
          <div className="headers-cell h-[50%]"></div>
          <div className="flex h-[50%] w-full items-center justify-center">
            <Checkbox id="header-checkbox" className="mb-2" />
          </div>
        </div>
      ),
      renderCell: ({ row }: { row: Row }) => (
        <div className="flex h-full items-center justify-center">
          <Checkbox id={`row-checkbox-${row.id}`} />
        </div>
      )
    },
    {
      key: 'kodecabang',
      name: 'Kode Cabang',
      resizable: true,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full flex-col items-center gap-1">
          <div className="headers-cell h-[50%] flex w-full items-center">
            <p className="text-sm font-normal">Kode Cabang</p>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="kodecabang"
              value={columnFilters.kodecabang}
              onChange={(value: string) => handleColumnFilterChange('kodecabang', value)}
              onClear={() => handleClearColumnFilter('kodecabang')}
              inputRef={(el) => {
                inputColRefs.current['kodecabang'] = el;
              }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'namacabang',
      name: 'Nama Cabang',
      resizable: true,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full flex-col items-center gap-1">
          <div className="headers-cell h-[50%] flex w-full items-center">
            <p className="text-sm font-normal">Nama Cabang</p>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="namacabang"
              value={columnFilters.namacabang}
              onChange={(value: string) => handleColumnFilterChange('namacabang', value)}
              onClear={() => handleClearColumnFilter('namacabang')}
              inputRef={(el) => {
                inputColRefs.current['namacabang'] = el;
              }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'keterangan',
      name: 'Keterangan',
      resizable: true,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full flex-col items-center gap-1">
          <div className="headers-cell h-[50%] flex w-full items-center">
            <p className="text-sm font-normal">Keterangan</p>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="keterangan"
              value={columnFilters.keterangan}
              onChange={(value: string) => handleColumnFilterChange('keterangan', value)}
              onClear={() => handleClearColumnFilter('keterangan')}
              inputRef={(el) => {
                inputColRefs.current['keterangan'] = el;
              }}
            />
          </div>
        </div>
      ),
    },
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
            {/* Tempat untuk FilterOptions nantinya */}
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        try {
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
        } catch (e) {
          // Abaikan jika bukan JSON
        }
        return <div className="text-xs text-gray-500">N/A</div>;
      }
    },
    {
      key: 'modifiedby',
      name: 'Modified By',
      resizable: true,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full flex-col items-center gap-1">
          <div className="headers-cell h-[50%] flex w-full items-center">
            <p className="text-sm font-normal">Modified By</p>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="modifiedby"
              value={columnFilters.modifiedby}
              onChange={(value: string) => handleColumnFilterChange('modifiedby', value)}
              onClear={() => handleClearColumnFilter('modifiedby')}
              inputRef={(el) => {
                inputColRefs.current['modifiedby'] = el;
              }}
            />
          </div>
        </div>
      ),
    },
    { key: 'created_at', name: 'Created At' },
    { key: 'updated_at', name: 'Updated At' },
  ], [columnFilters]); // Dependency ini wajib agar input UI selalu sinkron dengan state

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

        {/* --- DATA GRID --- */}
        <DataGrid
          columns={columns}
          // Gunakan data dari useQuery (otomatis tersaring dari backend)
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