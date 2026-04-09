import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import 'react-data-grid/lib/styles.scss'; // pastikan tetap .css
import DataGrid, { Column, DataGridHandle } from 'react-data-grid';
import ActionButton from 'src/components/custom-ui/ActionButton';
import { FaFileExport, FaPrint } from 'react-icons/fa6';
import { ImSpinner2 } from 'react-icons/im';
import { Checkbox } from 'src/components/ui/checkbox';
// --- IMPORT TANSTACK QUERY & KOMPONEN CUSTOM ---
import { debounce } from 'lodash';
import IcClose from '../../../../public/image/x.png';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import FilterOptions from 'src/components/custom-ui/FilterOptions';
import FilterInput from 'src/components/custom-ui/FilterInput';
import { api } from 'lib/utils/AxiosInstance';
import { Input } from 'src/components/ui/input';
import { FaSort, FaSortDown, FaSortUp, FaTimes } from 'react-icons/fa';
import { buildQueryParams, cancelPreviousRequest, handleContextMenu, loadGridConfig, resetGridConfig, saveGridConfig } from 'lib/utils';
import { EmptyRowsRenderer } from 'src/components/EmptyRows';
import { LoadRowsRenderer } from 'src/components/LoadRows';
import { useForm } from '@tanstack/react-form';
import FormCabang from './FormCabang';
import { useCreateCabang, useDeleteCabang, useUpdateCabang } from '../hook/useCabang';
import { Cabang, filterCabang } from '../types/cabang.types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

interface FormFieldCabang {
  id?: number | undefined
  kodecabang?: string
  namacabang?: string
  keterangan?: string
  statusaktif?: number
}

interface Filter {
  page: number;
  limit: number;
  search: string;
  sortBy: string;
  sortDirection: 'asc' | 'desc';
  filters: typeof filterCabang;
}

const fetchCabangAPI = async (filters: any, signal: AbortSignal): Promise<Cabang[]> => {
  signal.addEventListener('abort', () => {
    console.log('🛑 BOOM! Request dibatalkan oleh TanStack Query!');
  });
  const queryParams = buildQueryParams(filters);
  const response = await api.get('/cabang', {
    params: queryParams,
    signal: signal
  });
  return response.data.data || response.data;
};

const GridCabang = () => {
  const queryClient = useQueryClient();
  const gridRef = useRef<DataGridHandle>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null); // AbortController untuk cancel request
  const inputColRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const resizeDebounceTimeout = useRef<NodeJS.Timeout | null>(null); // Timer debounce untuk resize

  // const [columnFilters, setColumnFilters] = useState({...filterCabang});
  const [columnFilters, setColumnFilters] = useState<Filter>({
    page: 1,
    limit: 30,
    search: '',
    sortBy: 'kodecabang',
    sortDirection: 'asc',
    filters: {
      ...filterCabang
    }
  });
  const [prevFilters, setPrevFilters] = useState<Filter>(columnFilters);

  const [mode, setMode] = useState<string>('');
  const [rows, setRows] = useState<Cabang[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [dataGridKey, setDataGridKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [popOver, setPopOver] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<number>(0);
  const [isDataUpdated, setIsDataUpdated] = useState(false);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [checkedRows, setCheckedRows] = useState<Set<number>>(new Set());
  const [debouncedFilters, setDebouncedFilters] = useState(columnFilters);
  const [columnsOrder, setColumnsOrder] = useState<readonly number[]>([]);
  const [columnsWidth, setColumnsWidth] = useState<{ [key: string]: number }>(
    {}
  );
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // --- 4. TANSTACK QUERY (Server-Side Filtering) ---
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['cabang', debouncedFilters],
    queryFn: ({ signal }) => fetchCabangAPI(debouncedFilters, signal),
  });

  const { mutateAsync: createCabamg, isPending: isLoadingCreate,  } = useCreateCabang();
  const { mutateAsync: updateCabang, isPending: isLoadingUpdate } =
    useUpdateCabang();
  const { mutateAsync: deleteCabang, isPending: isLoadingDelete } =
    useDeleteCabang();

  const defaultCabang: FormFieldCabang = { 
    statusaktif: 1,
    kodecabang: ''
  }

  const forms = useForm({
    defaultValues: defaultCabang,
    onSubmit: ({ value }) => onSubmit(value),
    // validators: {
    //   onSubmit: ({ value }) => {
    //     console.log(value, 'di validators');
        
    //     if (!value.kodecabang) {
    //       return { kodecabang: 'Alamat wajib diisi' };
    //     }
    //   }
    // }
  })

  const debouncedFilterUpdate = useRef(
    debounce((colKey: string, value: string) => {
      setColumnFilters((prev) => ({
        ...prev,
        filters: { ...prev.filters, [colKey]: value },
        page: 1
      }));
      setCheckedRows(new Set());
      setIsAllSelected(false);
      setRows([]);
      setCurrentPage(1);
      setSelectedRow(0);
    }, 300) // Bisa dikurangi jadi 250-300ms
  ).current;

  const handleColumnFilterChange = useCallback(
    (colKey: string, value: string) => {
      queryClient.cancelQueries({ queryKey: ['cabang'] });
      cancelPreviousRequest(abortControllerRef);
      debouncedFilterUpdate(colKey, value);
    },
    []
  );

  // const handleColumnFilterChange = (colKey: keyof typeof columnFilters.filters, value: string) => {
  //   queryClient.cancelQueries({ queryKey: ['cabang'] });
  //   setColumnFilters((prev) => ({ ...prev, [colKey]: value }));
  //   setTimeout(() => {
  //     const inputElement = inputColRefs.current[colKey];
  //     if (inputElement) inputElement.focus();
  //   }, 50);
  // };

  // Logika untuk tombol "Clear (X)" pada FilterInput
  // const handleClearColumnFilter = (colKey: keyof typeof columnFilters.filters) => {
  //   queryClient.cancelQueries({ queryKey: ['cabang'] });
  //   setColumnFilters((prev) => ({ ...prev, [colKey]: '' }));
  // };

  const handleClearColumnFilter = useCallback((colKey: string) => {
    queryClient.cancelQueries({ queryKey: ['cabang'] });
    cancelPreviousRequest(abortControllerRef);

    setColumnFilters((prev) => ({
      ...prev,
      filters: { ...prev.filters, [colKey]: '' },
      page: 1
    }));
    setCheckedRows(new Set());
    setIsAllSelected(false);
    setRows([]);
    setCurrentPage(1);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    cancelPreviousRequest(abortControllerRef);
    const searchValue = e.target.value;
    setInputValue(searchValue);
    setCurrentPage(1);
    setColumnFilters((prev) => ({
      ...prev,
      filters: {
        ...filterCabang
      },
      search: searchValue,
      page: 1
    }));
    setCheckedRows(new Set());
    setIsAllSelected(false);
    setTimeout(() => {
      gridRef?.current?.selectCell({ rowIdx: 0, idx: 1 });
    }, 100);

    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 200);

    setSelectedRow(0);
    setCurrentPage(1);
    setRows([]);
  };

  const handleClearInput = () => {
    setColumnFilters((prev) => ({
      ...prev,
      filters: {
        ...prev.filters
      },
      search: '',
      page: 1
    }));
    setInputValue('');
  };

  const handleSort = (column: string) => {
    cancelPreviousRequest(abortControllerRef);
    const originalIndex = columns.findIndex((col) => col.key === column);

    // 2. hitung index tampilan berdasar columnsOrder
    //    jika belum ada reorder (columnsOrder kosong), fallback ke originalIndex
    const displayIndex =
      columnsOrder.length > 0
        ? columnsOrder.findIndex((idx) => idx === originalIndex)
        : originalIndex;

    const newSortOrder =
      columnFilters.sortBy === column && columnFilters.sortDirection === 'asc'
        ? 'desc'
        : 'asc';

    setColumnFilters((prevFilters) => ({
      ...prevFilters,
      sortBy: column,
      sortDirection: newSortOrder,
      page: 1
    }));
    setTimeout(() => {
      gridRef?.current?.selectCell({ rowIdx: 0, idx: displayIndex });
    }, 250);
    setSelectedRow(0);
    setCurrentPage(1);
    setRows([]);
  };

  const handleRowSelect = (rowId: number) => {
    setCheckedRows((prev) => {
      const updated = new Set(prev);
      if (updated.has(rowId)) {
        updated.delete(rowId);
      } else {
        updated.add(rowId);
      }

      setIsAllSelected(updated.size === rows.length);
      return updated;
    });
  };

  const handleSelectAll = () => {
    if (isAllSelected) {
      setCheckedRows(new Set());
    } else {
      const allIds = rows.map((row) => row.id);
      setCheckedRows(new Set(allIds));
    }
    setIsAllSelected(!isAllSelected);
  };

  // --- DEFINISI KOLOM ---
  const columns = useMemo((): Column<Cabang>[] => [
    {
      key: 'id', 
      name: 'NO', 
      width: 60,
      headerCellClass: 'column-headers',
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
                ...columnFilters,
                search: '',
                filters: {
                  ...filterCabang
                }
              })
              setInputValue('');
              setTimeout(() => {
                gridRef?.current?.selectCell({ rowIdx: 0, idx: 1 });
              }, 0);
            }}
          >
            <FaTimes className="bg-red-500 text-white" />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const rowIndex = rows.findIndex((row) => row.id === props.row.id);
        return (
          <div className="flex h-full w-full cursor-pointer items-center justify-center text-sm">
            {rowIndex + 1}
          </div>
        );
      }
    },
    {
      key: 'select',
      name: '',
      width: 50,
      resizable: true,
      draggable: true,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full cursor-pointer flex-col items-center gap-1">
          <div
            className="headers-cell h-[50%]"
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
          ></div>
          <div className="flex h-[50%] w-full items-center justify-center">
            <Checkbox
              checked={isAllSelected}
              onCheckedChange={() => handleSelectAll()}
              id="header-checkbox"
              className="mb-2"
            />
          </div>
        </div>
      ),
      renderCell: ({ row }: { row: Cabang }) => (
        <div className="flex h-full items-center justify-center">
          <Checkbox
            checked={checkedRows.has(row.id)}
            onCheckedChange={() => handleRowSelect(row.id)}
            id={`row-checkbox-${row.id}`}
          />
        </div>
      )
    },
    {
      key: 'kodecabang',
      name: 'Kode Cabang',
      resizable: true,
      draggable: true,
      width: 150,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full cursor-pointer flex-col items-center gap-1">
          <div 
            className="headers-cell h-[50%] flex w-full items-center"
            onClick={() => handleSort('kodecabang')}
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
          >
             <p className={`text-sm ${
                  columnFilters.sortBy === 'kodecabang' ? 'font-bold' : 'font-normal'
                }`}
              >
                Kode Cabang
              </p>
              <div className="ml-2">
                {columnFilters.sortBy === 'kodecabang' &&
                columnFilters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : columnFilters.sortBy === 'kodecabang' &&
                  columnFilters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="kodecabang"
              value={columnFilters.filters.kodecabang}
              onChange={(value: string) => handleColumnFilterChange('kodecabang', value)}
              onClear={() => handleClearColumnFilter('kodecabang')}
              inputRef={(el) => {
                inputColRefs.current['kodecabang'] = el;
              }}
            />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const columnFilter = columnFilters.filters.kodecabang || '';
        const cellValue = props.row.kodecabang || '';
        return (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
                  {highlightText(cellValue, columnFilters.search, columnFilter)}
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="rounded-none border border-zinc-400 bg-white text-sm text-zinc-900"
              >
                <p>{cellValue}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    {
      key: 'namacabang',
      name: 'Nama Cabang',
      resizable: true,
      draggable: true,
      width: 150,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full cursor-pointer flex-col items-center gap-1">
          <div 
            className="headers-cell h-[50%] flex w-full items-center"
            onClick={() => handleSort('namacabang')}
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
          >
            <p className={`text-sm ${
                  columnFilters.sortBy === 'namacabang' ? 'font-bold' : 'font-normal'
                }`}
              >
                Nama Cabang
              </p>
              <div className="ml-2">
                {columnFilters.sortBy === 'namacabang' &&
                columnFilters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : columnFilters.sortBy === 'namacabang' &&
                  columnFilters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="namacabang"
              value={columnFilters.filters.namacabang}
              onChange={(value: string) => handleColumnFilterChange('namacabang', value)}
              onClear={() => handleClearColumnFilter('namacabang')}
              inputRef={(el) => {
                inputColRefs.current['namacabang'] = el;
              }}
            />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const columnFilter = columnFilters.filters.namacabang || '';
        const cellValue = props.row.namacabang || '';
        return (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
                  {highlightText(cellValue, columnFilters.search, columnFilter)}
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="rounded-none border border-zinc-400 bg-white text-sm text-zinc-900"
              >
                <p>{cellValue}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    {
      key: 'keterangan',
      name: 'Keterangan',
      resizable: true,
      draggable: true,
      width: 150,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full cursor-pointer flex-col items-center gap-1">
          <div 
            className="headers-cell h-[50%] flex w-full items-center"
            onClick={() => handleSort('keterangan')}
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
          >
            <p className={`text-sm ${
                columnFilters.sortBy === 'keterangan' ? 'font-bold' : 'font-normal'
              }`}
            >
              Keterangan
            </p>
            <div className="ml-2">
              {columnFilters.sortBy === 'keterangan' &&
              columnFilters.sortDirection === 'asc' ? (
                <FaSortUp className="font-bold" />
              ) : columnFilters.sortBy === 'keterangan' &&
                columnFilters.sortDirection === 'desc' ? (
                <FaSortDown className="font-bold" />
              ) : (
                <FaSort className="text-zinc-400" />
              )}
            </div>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="keterangan"
              value={columnFilters.filters.keterangan}
              onChange={(value: string) => handleColumnFilterChange('keterangan', value)}
              onClear={() => handleClearColumnFilter('keterangan')}
              inputRef={(el) => {
                inputColRefs.current['keterangan'] = el;
              }}
            />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const columnFilter = columnFilters.filters.keterangan || '';
        const cellValue = props.row.keterangan || '';
        return (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
                  {highlightText(cellValue, columnFilters.search, columnFilter)}
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="rounded-none border border-zinc-400 bg-white text-sm text-zinc-900"
              >
                <p>{cellValue}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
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
      draggable: true,
      width: 150,
      headerCellClass: 'column-headers',
      renderHeaderCell: () => (
        <div className="flex h-full flex-col cursor-pointer items-center gap-1">
          <div 
            className="headers-cell h-[50%] flex w-full items-center"
            onClick={() => handleSort('modifiedby')}
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
          >
            <p className={`text-sm ${
                columnFilters.sortBy === 'modifiedby' ? 'font-bold' : 'font-normal'
              }`}
            >
              Modified By
            </p>
            <div className="ml-2">
              {columnFilters.sortBy === 'modifiedby' &&
              columnFilters.sortDirection === 'asc' ? (
                <FaSortUp className="font-bold" />
              ) : columnFilters.sortBy === 'modifiedby' &&
                columnFilters.sortDirection === 'desc' ? (
                <FaSortDown className="font-bold" />
              ) : (
                <FaSort className="text-zinc-400" />
              )}
            </div>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="modifiedby"
              value={columnFilters.filters.modifiedby}
              onChange={(value: string) => handleColumnFilterChange('modifiedby', value)}
              onClear={() => handleClearColumnFilter('modifiedby')}
              inputRef={(el) => {
                inputColRefs.current['modifiedby'] = el;
              }}
            />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const columnFilter = columnFilters.filters.modifiedby || '';
        const cellValue = props.row.modifiedby || '';
        return (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
                  {highlightText(cellValue, columnFilters.search, columnFilter)}
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="rounded-none border border-zinc-400 bg-white text-sm text-zinc-900"
              >
                <p>{cellValue}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    { 
      key: 'created_at', 
      name: 'Created At', 
      width: 150,
      resizable: true,
      draggable: true,
      renderHeaderCell: () => (
        <div className="flex h-full flex-col cursor-pointer items-center gap-1">
          <div 
            onClick={() => handleSort('created_at')}
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
            className="headers-cell h-[50%] flex w-full items-center"
          >
            <p className={`text-sm ${
                columnFilters.sortBy === 'created_at' ? 'font-bold' : 'font-normal'
              }`}
            >
              Created At
            </p>
            <div className="ml-2">
              {columnFilters.sortBy === 'created_at' &&
              columnFilters.sortDirection === 'asc' ? (
                <FaSortUp className="font-bold" />
              ) : columnFilters.sortBy === 'created_at' &&
                columnFilters.sortDirection === 'desc' ? (
                <FaSortDown className="font-bold" />
              ) : (
                <FaSort className="text-zinc-400" />
              )}
            </div>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="created_at"
              value={columnFilters.filters.created_at}
              onChange={(value: string) => handleColumnFilterChange('created_at', value)}
              onClear={() => handleClearColumnFilter('created_at')}
              inputRef={(el) => {
                inputColRefs.current['created_at'] = el;
              }}
            />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const columnFilter = columnFilters.filters.created_at || '';
        const cellValue = props.row.created_at || '';
        return (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
                  {highlightText(cellValue, columnFilters.search, columnFilter)}
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="rounded-none border border-zinc-400 bg-white text-sm text-zinc-900"
              >
                <p>{cellValue}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
    { 
      key: 'updated_at', 
      name: 'Updated At', 
      width: 150,
      resizable: true,
      draggable: true,
      renderHeaderCell: () => (
        <div className="flex h-full flex-col cursor-pointer items-center gap-1">
          <div 
            onClick={() => handleSort('updated_at')}
            onContextMenu={(event) =>
              setContextMenu(handleContextMenu(event))
            }
            className="headers-cell h-[50%] flex w-full items-center"
          >
            <p className={`text-sm ${
                columnFilters.sortBy === 'updated_at' ? 'font-bold' : 'font-normal'
              }`}
            >
              Updated At
            </p>
            <div className="ml-2">
              {columnFilters.sortBy === 'updated_at' &&
              columnFilters.sortDirection === 'asc' ? (
                <FaSortUp className="font-bold" />
              ) : columnFilters.sortBy === 'updated_at' &&
                columnFilters.sortDirection === 'desc' ? (
                <FaSortDown className="font-bold" />
              ) : (
                <FaSort className="text-zinc-400" />
              )}
            </div>
          </div>
          <div className="relative h-[50%] w-full px-1">
            <FilterInput
              colKey="updated_at"
              value={columnFilters.filters.updated_at}
              onChange={(value: string) => handleColumnFilterChange('updated_at', value)}
              onClear={() => handleClearColumnFilter('updated_at')}
              inputRef={(el) => {
                inputColRefs.current['updated_at'] = el;
              }}
            />
          </div>
        </div>
      ),
      renderCell: (props: any) => {
        const columnFilter = columnFilters.filters.updated_at || '';
        const cellValue = props.row.updated_at || '';
        return (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
                  {highlightText(cellValue, columnFilters.search, columnFilter)}
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="rounded-none border border-zinc-400 bg-white text-sm text-zinc-900"
              >
                <p>{cellValue}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
    },
  ], [columnFilters, rows, checkedRows]); // Dependency ini wajib agar input UI selalu sinkron dengan state

  const orderedColumns = useMemo(() => {
    if (Array.isArray(columnsOrder) && columnsOrder.length > 0) {
      // filter key columns dengan key yg ada di columnsWidth
      const filteredColumns = columns.filter((col) =>
        Object.prototype.hasOwnProperty.call(columnsWidth, col.key)
      );
      // Mapping dan filter untuk menghindari undefined
      return columnsOrder
        .map((orderIndex) => filteredColumns[orderIndex])
        .filter((col) => col !== undefined);
    }
    return columns;
  }, [columns, columnsOrder]);

  const finalColumns = useMemo(() => {
    return orderedColumns.map((col) => ({
      ...col,
      width: columnsWidth[col.key] ?? col.width
    }));
  }, [orderedColumns, columnsWidth]);

  const onColumnResize = (index: number, width: number) => {
    const columnKey = columns[columnsOrder[index]].key; // 1) Dapatkan key kolom yang di-resize

    const newWidthMap = { ...columnsWidth, [columnKey]: width }; // 2) Update state width seketika (biar kolom langsung responsif)
    setColumnsWidth(newWidthMap);

    if (resizeDebounceTimeout.current) {
      // 3) Bersihkan timeout sebelumnya agar tidak menumpuk
      clearTimeout(resizeDebounceTimeout.current);
    }

    // 4) Set ulang timer: hanya ketika 300ms sejak resize terakhir berlalu,
    //    saveGridConfig akan dipanggil
    resizeDebounceTimeout.current = setTimeout(() => {
      saveGridConfig(
        '01',
        'GridCabang',
        [...columnsOrder],
        newWidthMap
      );
    }, 300);
  };

  const onColumnsReorder = (sourceKey: string, targetKey: string) => {
    setColumnsOrder((prevOrder) => {
      const sourceIndex = prevOrder.findIndex(
        (index) => columns[index].key === sourceKey
      );
      const targetIndex = prevOrder.findIndex(
        (index) => columns[index].key === targetKey
      );

      const newOrder = [...prevOrder];
      newOrder.splice(targetIndex, 0, newOrder.splice(sourceIndex, 1)[0]);

      saveGridConfig(
        '01',
        'GridCabang',
        [...newOrder],
        columnsWidth
      );
      return newOrder;
    });
  };

  const handleAdd = async () => {
    setPopOver(true);
    setMode('add');
    forms.reset();
  };

  const handleEdit = async () => {
    if (selectedRow !== null) {
      const rowData = rows[selectedRow];
    //   const result = await checkValidationLabaRugiKalkulasiFn({
    //     aksi: 'EDIT',
    //     value: rowData.id
    //   });

    //   if (result.data.status == 'failed') {
    //     alert({
    //       title: result.data.message,
    //       variant: 'danger',
    //       submitText: 'OK'
    //     });
    //   } else {
        setPopOver(true);
        setMode('edit');
      // }
    }
  };

  const handleDelete = async () => {
    try {
      if (selectedRow !== null) {
        // const rowData = rows[selectedRow];

        // const result = await checkValidationLabaRugiKalkulasiFn({
        //   aksi: 'DELETE',
        //   value: rowData.id
        // });

        // if (result.data.status == 'failed') {
        //   alert({
        //     title: result.data.message,
        //     variant: 'danger',
        //     submitText: 'OK'
        //   });
        // } else {
          setMode('delete');
          setPopOver(true);
        // }
      }
    } catch (error) {
      console.error('Error in handleDelete:', error);
      alert({
        title: 'Error!',
        variant: 'danger',
        submitText: 'OK'
      });
    } 
    // finally {
    //   dispatch(setProcessed());
    // }
  };

  const handleView = () => {
    // if (selectedRow !== null) {
      setMode('view');
      setPopOver(true);
    // }
  };

  const handleClose = () => {
    setPopOver(false);
    setMode('');
    // clearError();
    forms.reset();
  };

  const onSuccess = async (id: number, indexOnPage: any, pageNumber: any,) => {
    try {
      forms.reset();
      setPopOver(false);

      if (mode !== 'delete') {
        const response = await api.get(`/redis/get/cabang-${id}`);

        // Set the rows only if the data has changed
        if (JSON.stringify(response.data) !== JSON.stringify(rows)) {
          // setRows(response.data);
          setIsDataUpdated(true);
          // setCurrentPage(pageNumber);
          // setSelectedRow(indexOnPage);
          setTimeout(() => {
            gridRef?.current?.selectCell({
              rowIdx: indexOnPage,
              idx: 1
            });
          }, 200);
        }
      }
      setIsDataUpdated(false);
    } catch (error) {
      console.error('Error during onSuccess:', error);
    } 
  };

  const onSubmit = async (values: FormFieldCabang) => {
    try {
      const selectedRowId = rows[selectedRow]?.id;
      if (mode === 'delete') {
        if (selectedRowId) {
          await deleteCabang(selectedRowId, {
            onSuccess: () => {
              setPopOver(false);
              setRows((prevRows) =>
                prevRows.filter((row) => row.id !== selectedRowId)
              );

              if (selectedRow === rows.length - 1 && rows.length > 1) {
                setSelectedRow(selectedRow - 1);
                gridRef?.current?.selectCell({
                  rowIdx: selectedRow - 1,
                  idx: 1
                });
              } else if (rows.length === 1) {
                setSelectedRow(0);
                setRows([]);
              } else {
                setSelectedRow(selectedRow);
                gridRef?.current?.selectCell({ rowIdx: selectedRow, idx: 1 });
              }
            }
          });
        }
      } else if (mode === 'add') {
        const payload = {
          ...values,
          filters: {
            ...columnFilters
          }
        };
        const newOrder = await createCabamg(payload, {
          onSuccess: (data) => onSuccess(data.newItem.id, data.indexOnPage, data.pageNumber)
        });
        if (newOrder !== undefined && newOrder !== null) {
        }
        return;
      } else if (selectedRowId && mode === 'edit') {
        const payload = {
          ...values,
          filters: {
            ...columnFilters
          }
        }
        await updateCabang(
          {
            id: selectedRowId as unknown as number,
            fields: payload
          },
          {
            onSuccess: (data) => {
              onSuccess(selectedRowId, data.indexOnPage, data.pageNumber);
            }
          }
        );
        queryClient.invalidateQueries({ queryKey: ['cabang'] });
      }
    } catch (error: any) {
      console.error(`Error ${mode}ing kegiatan data:`, error);
      // if (error.code === 1) {
      //   alert({
      //     title: 'WAJIB MENYETUJUI LOKASI UNTUK MELAKUKAN TAMBAH KEGIATAN',
      //     variant: 'danger',
      //     submitText: 'OK'
      //   });
      // }

      // handle error backend
      const res = error.response?.data;
      if (res?.statusCode === 400) {
        res.message?.forEach((e: any) => {
          forms.setFieldMeta(e.path[0], (meta: any) => ({
            ...meta,
            errors: [e.message]
          }));
        });
      }
    } finally {
      // dispatch(setProcessed());
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      contextMenuRef.current &&
      !contextMenuRef.current.contains(event.target as Node)
    ) {
      setContextMenu(null);
    }
  };

  function handleCellClick(args: { row: Cabang }) {
    const clickedRow = args.row;
    const rowIndex = rows.findIndex((r:any) => r.id === clickedRow.id);
    if (rowIndex !== -1) {
      setSelectedRow(rowIndex);
    }
  }

  function getRowClass(row: Cabang) {
    const rowIndex = rows.findIndex((r) => r.id === row.id);
    return rowIndex === selectedRow ? 'selected-row' : '';
  }

  function rowKeyGetter(row: Cabang) {
    return row.id;
  }

  function highlightText(
    text: string | number | null | undefined,
    search: string,
    columnFilter: string = ''
  ) {
    const textValue = text != null ? String(text) : '';
    if (!textValue) return '';

    const searchTerm = columnFilter?.trim() || search?.trim() || '';

    if (!searchTerm) {
      return textValue;
    }

    // 1. Fungsi untuk escape regex‐meta chars
    const escapeRegExp = (s: string) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');

    // Create regex for continuous string match
    const escapedTerm = escapeRegExp(searchTerm);
    const regex = new RegExp(`(${escapedTerm})`, 'gi');

    // Replace all occurrences
    const highlighted = textValue.replace(
      regex,
      (match) =>
        `<span style="background-color: yellow; font-size: 13px; font-weight: 500">${match}</span>`
    );

    return (
      <span
        className="text-sm"
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
    );
  }

  useEffect(() => {
    loadGridConfig(
      '01',
      'GridCabang',
      columns,
      setColumnsOrder,
      setColumnsWidth
    );
  }, []);

  useEffect(() => {
    setIsFirstLoad(true);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(columnFilters);
    }, 500);

    return () => clearTimeout(timer);
  }, [columnFilters]);

  useEffect(() => {
    if (isFirstLoad && gridRef.current && rows.length > 0) {
      setSelectedRow(0);
      gridRef.current.selectCell({ rowIdx: 0, idx: 1 });
      setIsFirstLoad(false);
    }
  }, [rows, isFirstLoad]);

  useEffect(() => {
    if (!data || isDataUpdated) return;

    const newRows = data || [];    

    setRows((prevRows) => {
      if (currentPage === 1 || columnFilters !== prevFilters) {
        setCurrentPage(1); // Reset data if filter changes (first page)
        // setFetchedPages(new Set([1])); // Reset fetchedPages to [1]
        return newRows; // Use the fetched new rows directly
      }

      return prevRows;
    });    
    setPrevFilters(columnFilters);
  }, [data, currentPage, columnFilters, isDataUpdated]);

  useEffect(() => {
    const headerCells = document.querySelectorAll('.rdg-header-row .rdg-cell');
    headerCells.forEach((cell) => {
      cell.setAttribute('tabindex', '-1');
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (gridRef.current && dataGridKey) {
      setTimeout(() => {
        gridRef.current?.selectCell({ rowIdx: 0, idx: 1 });
        setIsFirstLoad(false);
      }, 0);
    }
  }, [dataGridKey]);

  useEffect(() => {
    const rowData = rows[selectedRow];

    if (selectedRow !== null && rows.length > 0 && mode !== 'add') {
      forms.setFieldValue('id', Number(rowData?.id));
      forms.setFieldValue('kodecabang', rowData?.kodecabang);
      forms.setFieldValue('namacabang', rowData?.namacabang);
      forms.setFieldValue('statusaktif', rowData?.statusaktif);
      forms.setFieldValue('keterangan', rowData?.keterangan);
    } 
    // else if (selectedRow !== null && rows.length > 0 && mode === 'add') {
    //   forms.setFieldValue('id', 0);
    // }
  }, [forms, selectedRow, rows, mode, popOver]);

  // useEffect(() => {
  //   columns.forEach((col) => {
  //     // Initialize the refs based on columns dynamically
  //     if (!inputColRefs.current[col.key]) {
  //       inputColRefs.current[col.key] = null;
  //     }
  //   });
  // }, []);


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
                ref={inputRef}
                value={inputValue}
                onChange={(e) => {
                  handleInputChange(e);
                }}
              className="m-2 h-[28px] w-[200px] rounded-sm"
              placeholder="Type to search..."
            />
            {(columnFilters.search !== '' || inputValue !== '') && (
              <Button
                type="button"
                variant="ghost"
                className="absolute right-2 text-gray-500 hover:bg-transparent"
                onClick={handleClearInput}
              >
                <img src={IcClose} width={15} height={15} alt="close" />
              </Button>
            )}
          </div>
        </div>

        {/* --- DATA GRID --- */}
        <DataGrid
          key={dataGridKey}
          columns={finalColumns}
          // Gunakan data dari useQuery (otomatis tersaring dari backend)
          rows={data ?? []}
          rowHeight={30}
          headerRowHeight={70}
          rowClass={getRowClass}
          rowKeyGetter={rowKeyGetter}
          className={'rdg-light fill-grid h-[450px]'}
          onCellClick={handleCellClick}
          enableVirtualization={false}
          onColumnResize={onColumnResize}
          onColumnsReorder={onColumnsReorder}
          onSelectedCellChange={(args) => {
            handleCellClick({ row: args.row });
          }}
          renderers={{
            noRowsFallback: isError ? (
              <div className="text-sm font-medium text-red-500">
                Gagal memuat data: {error instanceof Error ? error.message : 'Error API'}
              </div>
            ) : <EmptyRowsRenderer />
          }}
        />

        {isLoading ? <LoadRowsRenderer /> : null}
        {contextMenu && (
          <div
            ref={contextMenuRef}
            className="bg-background-input"
            style={{
              position: 'fixed', // Fixed agar koordinat sesuai dengan viewport
              top: contextMenu.y, // Pastikan contextMenu.y berasal dari event.clientY
              left: contextMenu.x, // Pastikan contextMenu.x berasal dari event.clientX
              // backgroundColor: 'white',
              boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
              padding: '8px',
              borderRadius: '4px',
              zIndex: 1000
            }}
          >
            <Button
              variant="default"
              // onClick={resetGridConfig}
              onClick={() => {
                resetGridConfig(
                  '01',
                  'GridCabang',
                  columns,
                  setColumnsOrder,
                  setColumnsWidth
                );
                setContextMenu(null);
                setDataGridKey((prevKey) => prevKey + 1);
                gridRef?.current?.selectCell({ rowIdx: 0, idx: 0 });
              }}
            >
              Reset
            </Button>
          </div>
        )}

        {/* --- FOOTER ACTION BUTTON --- */}
        <div className="flex flex-row justify-between border border-x-0 border-b-0 border-border bg-background-grid-header p-2">
          <ActionButton
            module="cabang"
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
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

      <FormCabang
        popOver={popOver}
        setPopOver={setPopOver}
        forms={forms}
        mode={mode}
        handleClose={handleClose}
        // onSubmit={forms.handleSubmit()}
        isLoadingCreate={isLoadingCreate}
        isLoadingDelete={isLoadingDelete}
        isLoadingUpdate={isLoadingUpdate}
      />
    </div>
  );
};

export default GridCabang;