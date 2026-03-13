import React, { useEffect, useMemo, useRef, useState } from 'react';
import 'react-data-grid/lib/styles.scss';
import DataGrid, {
  CellClickArgs,
  CellKeyDownArgs,
  Column,
  DataGridHandle
} from 'react-data-grid';
import { ImSpinner2 } from 'react-icons/im';
import ActionButton from '~/components/custom-ui/ActionButton';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query'; // UPDATE: Gunakan versi @tanstack
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store/store';
import { toast } from '@/hooks/use-toast';
// import FormCabang from './FormCabang';
import {
  ICabang,
  resetCabang,
  setCabang
} from '@/lib/store/cabangSlice/cabangSlice';
import {
  useCreateCabang,
  useDeleteCabang,
  useGetAllCabang,
  useUpdateCabang
} from '@/lib/server/useCabang';
import { CabangInput, cabangSchema } from '@/lib/validations/cabang.validation';
import { formatDateTime } from '@/lib/utils';
import {
  FaFileExport,
  FaPlus,
  FaPrint,
  FaSort,
  FaSortDown,
  FaSortUp,
  FaTimes
} from 'react-icons/fa';
import { Input } from '@/components/ui/input';
import { api, api2 } from '@/lib/utils/AxiosInstance';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
// REMOVED: import { useRouter } from 'next/navigation'; (Gunakan @tanstack/react-router jika butuh)
import {
  checkCabangFn,
  exportCabangBySelectFn,
  exportCabangFn,
  getAllCabangFn,
  reportCabangBySelectFn
} from '@/lib/apis/cabang.api';
import { HiDocument } from 'react-icons/hi2';
import { setReportData } from '@/lib/store/reportSlice/reportSlice';
import { Checkbox } from '@/components/ui/checkbox';
import { useAlert } from '@/lib/store/client/useAlert';
import { Button } from '@/components/ui/button';
// REMOVED: import Image from 'next/image';
import IcClose from '@/public/image/x.svg';
import { getParameterFn } from '@/lib/apis/parameter.api';
import {
  setLoaded,
  setLoading,
  setProcessed,
  setProcessing
} from '@/lib/store/loadingSlice/loadingSlice';
import { useSession } from 'next-auth/react'; // WARNING: Kamu mungkin perlu mengganti ini dengan Auth Context bawaanmu
import { useTheme } from 'next-themes';
import FilterOptions from '@/components/custom-ui/FilterOptions';
import FilterInput from '@/components/custom-ui/FilterInput';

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
interface Filter {
  page: number;
  limit: number;
  search: string;
  filters: {
    kodecabang: string;
    namacabang: string;
    keterangan: string;
    statusaktif: string;
    modifiedby: string;
    created_at: string;
    updated_at: string;
  };
  sortBy: string;
  sortDirection: 'asc' | 'desc';
}
interface GridConfig {
  columnsOrder: number[];
  columnsWidth: { [key: string]: number };
}

const GridCabang = () => {
  const [filters, setFilters] = useState<Filter>({
    page: 1,
    limit: 20,
    filters: {
      kodecabang: '',
      namacabang: '',
      keterangan: '',
      statusaktif: '',
      modifiedby: '',
      created_at: '',
      updated_at: ''
    },
    search: '',
    sortBy: 'namacabang',
    sortDirection: 'asc'
  });
  const { theme, resolvedTheme } = useTheme();
  const isDark = theme === 'dark' || resolvedTheme === 'dark';
  const [currentPage, setCurrentPage] = useState(1);
  const { data: cabang, isLoading: isLoadingCabang } = useGetAllCabang({
    ...filters,
    page: currentPage
  });
  const { reportData } = useSelector((state: RootState) => state.report);
  const inputColRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const [selectedRow, setSelectedRow] = useState<number>(0);
  const { data: session, status } = useSession();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [inputValue, setInputValue] = useState<string>('');
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const resizeDebounceTimeout = useRef<NodeJS.Timeout | null>(null);
  const [popOver, setPopOver] = useState<boolean>(false);
  const [prevFilters, setPrevFilters] = useState<Filter>(filters);
  const { mutate: createCabang, isLoading: isLoadingCreate } = useCreateCabang();
  const [isFetchingManually, setIsFetchingManually] = useState(false);
  const { mutate: updateCabang, isLoading: isLoadingUpdate } = useUpdateCabang();
  const [columnsOrder, setColumnsOrder] = useState<readonly number[]>([]);
  const [columnsWidth, setColumnsWidth] = useState<{ [key: string]: number }>({});

  const [dataGridKey, setDataGridKey] = useState(0);

  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const { mutateAsync: deleteCabang, isLoading: isLoadingDelete } = useDeleteCabang();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [fetchedPages, setFetchedPages] = useState(new Set([currentPage]));
  const [rows, setRows] = useState<Row[]>([]);
  const [viewMode, setViewMode] = useState<boolean>(false);
  const [deleteMode, setDeleteMode] = useState<boolean>(false);
  const [checkedRows, setCheckedRows] = useState<Set<number>>(new Set());
  const [isAllSelected, setIsAllSelected] = useState(false);
  const dispatch = useDispatch();
  const { alert } = useAlert();

  const forms = useForm<CabangInput>({
    resolver: zodResolver(cabangSchema),
    mode: 'onTouched',
    defaultValues: {
      kodecabang: '',
      nama: '',
      keterangan: '',
      statusaktif: 0
    }
  });

  const handleColumnFilterChange = (
    colKey: keyof Filter['filters'],
    value: string
  ) => {
    setFilters((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        [colKey]: value
      },
      search: '',
      page: 1
    }));
    setInputValue('');
    setCheckedRows(new Set());
    setIsAllSelected(false);
    setTimeout(() => {
      gridRef?.current?.selectCell({ rowIdx: 0, idx: 1 });
    }, 100);
    setTimeout(() => {
      const ref = inputColRefs.current[colKey];
      if (ref) {
        ref.focus();
      }
    }, 200);
    setSelectedRow(0);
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

  function highlightText(
    text: string | number | null | undefined,
    search: string,
    columnFilter: string = ''
  ) {
    const textValue = text !== null && text !== undefined ? String(text) : '';
    if (!textValue) return '';

    if (!search.trim() && !columnFilter.trim()) return textValue;

    const combinedSearch = search + columnFilter;
    const regex = new RegExp(`(${combinedSearch})`, 'gi');

    const parts = textValue.split(regex);

    return parts.map((part, index) =>
      part.toLowerCase() === combinedSearch.toLowerCase() ? (
        <span
          className="text-sm"
          key={index}
          style={{ backgroundColor: 'yellow' }}
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setInputValue(searchValue);
    setCurrentPage(1);
    setFilters((prev) => ({
      ...prev,
      filters: {
        kodecabang: '',
        namacabang: '',
        keterangan: '',
        modifiedby: '',
        created_at: '',
        updated_at: '',
        statusaktif: ''
      },
      search: searchValue,
      page: 1
    }));
    setCheckedRows(new Set());
    setIsAllSelected(false);
    setTimeout(() => {
      gridRef?.current?.selectCell({ rowIdx: 0, idx: 1 });
    }, 200);

    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 300);

    setSelectedRow(0);
    setFetchedPages(new Set([1]));
    setCurrentPage(1);
    setRows([]);
  };

  const handleClearInput = () => {
    setFilters((prev) => ({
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
    const newSortOrder =
      filters.sortBy === column && filters.sortDirection === 'asc'
        ? 'desc'
        : 'asc';

    setFilters((prevFilters) => ({
      ...prevFilters,
      sortBy: column,
      sortDirection: newSortOrder,
      page: 1
    }));
    setTimeout(() => {
      gridRef?.current?.selectCell({ rowIdx: 0, idx: 1 });
    }, 250);
    setSelectedRow(0);
    setCurrentPage(1);
    setFetchedPages(new Set([1]));
    setRows([]);
  };

  const [statusAktifOptions, setStatusAktifOptions] = useState<
    { value: string; label: string }[]
  >([]);

  const parameterData = async (params: string[]) => {
    try {
      const results = await Promise.all(
        params.map((param) => getParameterFn({ filters: { grp: param } }))
      );

      results.forEach((res, index) => {
        const options = res.data.map((item: any) => ({
          value: item.id,
          label: item.text
        }));

        if (params[index] === 'status aktif') {
          setStatusAktifOptions(options);
        }
      });
    } catch (error) {
      console.error('Error fetching parameter data:', error);
    }
  };

  useEffect(() => {
    const params = ['status aktif', 'periodecabang', 'minus cuti'];
    parameterData(params);
  }, []);

  const columns = useMemo((): Column<Row>[] => {
    return [
      {
        key: 'nomor',
        name: 'NO',
        width: 50,
        resizable: true,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full flex-col items-center gap-1">
            <div className="headers-cell h-[50%] items-center justify-center text-center">
              <p className="text-sm font-normal">No.</p>
            </div>
            <div
              className="flex h-[50%] w-full cursor-pointer items-center justify-center"
              onClick={() => {
                setFilters({
                  ...filters,
                  search: '',
                  filters: {
                    kodecabang: '',
                    namacabang: '',
                    keterangan: '',
                    modifiedby: '',
                    created_at: '',
                    updated_at: '',
                    statusaktif: ''
                  }
                }),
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
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div className="headers-cell h-[50%]"></div>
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
        renderCell: ({ row }: { row: Row }) => (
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
              className="headers-cell h-[50%]"
              onClick={() => handleSort('kodecabang')}
              onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'kodecabang' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Kode Cabang
              </p>
              <div className="ml-2">
                {filters.sortBy === 'kodecabang' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'kodecabang' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="kodecabang"
                value={filters.filters.kodecabang || ''}
                onChange={(value) =>
                  handleColumnFilterChange('kodecabang', value)
                }
                onClear={() => handleColumnFilterChange('kodecabang', '')}
                inputRef={(el) => {
                  inputColRefs.current['kodecabang'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.kodecabang || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.kodecabang || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },
      {
        key: 'namacabang',
        name: 'namacabang',
        resizable: true,
        draggable: true,
        headerCellClass: 'column-headers',
        width: 150,
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('namacabang')}
              onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'namacabang' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Nama Cabang
              </p>
              <div className="ml-2">
                {filters.sortBy === 'namacabang' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'namacabang' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>

            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="namacabang"
                value={filters.filters.namacabang || ''}
                onChange={(value) =>
                  handleColumnFilterChange('namacabang', value)
                }
                onClear={() => handleColumnFilterChange('namacabang', '')}
                inputRef={(el) => {
                  inputColRefs.current['namacabang'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.namacabang || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.namacabang || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },
      {
        key: 'statusaktif',
        name: 'STATUS AKTIF',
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
              <FilterOptions
                endpoint="parameter"
                value="id"
                label="text"
                filterBy={{ grp: 'STATUS AKTIF', subgrp: 'STATUS AKTIF' }}
                onChange={(value) =>
                  handleColumnFilterChange('statusaktif', value)
                }
              />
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
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('modifiedby')}
              onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'modifiedby' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Modified By
              </p>
              <div className="ml-2">
                {filters.sortBy === 'modifiedby' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'modifiedby' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>

            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="modifiedby"
                value={filters.filters.modifiedby || ''}
                onChange={(value) =>
                  handleColumnFilterChange('modifiedby', value)
                }
                onClear={() => handleColumnFilterChange('modifiedby', '')}
                inputRef={(el) => {
                  inputColRefs.current['modifiedby'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.modifiedby || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.modifiedby || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },
      {
        key: 'created_at',
        name: 'Created At',
        resizable: true,
        draggable: true,
        headerCellClass: 'column-headers',
        width: 150,
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('created_at')}
              onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'created_at' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Created At
              </p>
              <div className="ml-2">
                {filters.sortBy === 'created_at' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'created_at' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>

            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="created_at"
                value={filters.filters.created_at || ''}
                onChange={(value) =>
                  handleColumnFilterChange('created_at', value)
                }
                onClear={() => handleColumnFilterChange('created_at', '')}
                inputRef={(el) => {
                  inputColRefs.current['created_at'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.created_at || '';
          return (
            <div className="m-0 flex h-full w-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.created_at || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },
      {
        key: 'updated_at',
        name: 'Updated At',
        resizable: true,
        draggable: true,
        headerCellClass: 'column-headers',
        width: 150,
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('updated_at')}
              onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'updated_at' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Updated At
              </p>
              <div className="ml-2">
                {filters.sortBy === 'updated_at' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'updated_at' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>

            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="updated_at"
                value={filters.filters.updated_at || ''}
                onChange={(value) =>
                  handleColumnFilterChange('updated_at', value)
                }
                onClear={() => handleColumnFilterChange('updated_at', '')}
                inputRef={(el) => {
                  inputColRefs.current['updated_at'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.updated_at || '';
          return (
            <div className="m-0 flex h-full w-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.updated_at || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      }
    ];
  }, [filters, rows, filters.filters, checkedRows]);

  function isAtTop({ currentTarget }: React.UIEvent<HTMLDivElement>): boolean {
    return currentTarget.scrollTop <= 10;
  }
  function isAtBottom(event: React.UIEvent<HTMLDivElement>): boolean {
    const { currentTarget } = event;
    if (!currentTarget) return false;

    return (
      currentTarget.scrollTop + currentTarget.clientHeight >=
      currentTarget.scrollHeight - 2
    );
  }
  async function handleScroll(event: React.UIEvent<HTMLDivElement>) {
    if (isLoadingCabang || !hasMore || rows.length === 0) return;

    const findUnfetchedPage = (pageOffset: number) => {
      let page = currentPage + pageOffset;
      while (page > 0 && fetchedPages.has(page)) {
        page += pageOffset;
      }
      return page > 0 ? page : null;
    };

    if (isAtBottom(event)) {
      const nextPage = findUnfetchedPage(1);

      if (nextPage && nextPage <= totalPages && !fetchedPages.has(nextPage)) {
        setCurrentPage(nextPage);
        setIsAllSelected(false);
      }
    }

    if (isAtTop(event)) {
      const prevPage = findUnfetchedPage(-1);
      if (prevPage && !fetchedPages.has(prevPage)) {
        setCurrentPage(prevPage);
      }
    }
  }

  const gridRef = useRef<DataGridHandle>(null);

  function handleCellClick(args: CellClickArgs<Row>) {
    const clickedRow = args.row;
    const rowIndex = rows.findIndex((r) => r.id === clickedRow.id);
    const foundRow = rows.find((r) => r.id === clickedRow?.id);
    if (rowIndex !== -1 && foundRow) {
      setSelectedRow(rowIndex);
      dispatch(setCabang(foundRow as unknown as ICabang));
    }
  }

  // Peringatan: Akses DOM manual di dalam komponen kurang disarankan di React.
  // Sebaiknya tangani ini via className atau CSS file, tapi saya biarkan agar tidak merusak fungsionalitas aslimu.
  useEffect(() => {
    document.querySelectorAll('.column-headers').forEach((element) => {
      element.classList.remove('c1kqdw7y7-0-0-beta-47');
    });
  });

  async function handleKeyDown(
    args: CellKeyDownArgs<Row>,
    event: React.KeyboardEvent
  ) {
    const visibleRowCount = 10;
    const firstDataRowIndex = 0;
    const selectedRowId = rows[selectedRow]?.id;

    if (event.key === 'ArrowDown') {
      setSelectedRow((prev) => {
        if (prev === null) return firstDataRowIndex;
        const nextRow = Math.min(prev + 1, rows.length - 1);
        return nextRow;
      });
    } else if (event.key === 'ArrowUp') {
      setSelectedRow((prev) => {
        if (prev === null) return firstDataRowIndex;
        const newRow = Math.max(prev - 1, firstDataRowIndex);
        return newRow;
      });
    } else if (event.key === 'PageDown') {
      setSelectedRow((prev) => {
        if (prev === null) return firstDataRowIndex;

        const nextRow = Math.min(prev + visibleRowCount - 1, rows.length - 1);
        return nextRow;
      });
    } else if (event.key === 'PageUp') {
      setSelectedRow((prev) => {
        if (prev === null) return firstDataRowIndex;

        const newRow = Math.max(prev - visibleRowCount + 1, firstDataRowIndex);
        return newRow;
      });
    } else if (event.key === ' ') {
      if (selectedRowId !== undefined) {
        handleRowSelect(selectedRowId);
      }
    }
  }

  const fetchDataForPage = async (page: number, filters: Filter) => {
    try {
      const response = await getAllCabangFn({
        page: page,
        limit: filters.limit,
        search: filters.search || '',
        sortBy: filters.sortBy,
        sortDirection: filters.sortDirection,
        filters: filters.filters
      });

      const data = response.data;
      return data;
    } catch (error) {
      console.error('Error fetching data:', error);
      return [];
    }
  };

  const onSuccess = async (id: number) => {
    try {
      forms.reset();
      dispatch(resetCabang());

      setPopOver(false);
      setIsFetchingManually(true);
      if (!deleteMode) {
        setRows([]);
        const response = await api2.get(`/redis/get/cabang-${id}`);
        const { pageNumber, indexOnPage } = response.data;
        const pageData = await fetchDataForPage(pageNumber, {
          ...filters,
          limit: 20,
          page: pageNumber
        });
        setRows(pageData);
        const selectedRowData = pageData[indexOnPage];
        dispatch(setCabang(selectedRowData as unknown as ICabang));
        setCurrentPage(pageNumber);
        setFetchedPages(new Set([pageNumber]));
        setSelectedRow(indexOnPage);
        setTimeout(() => {
          gridRef?.current?.selectCell({ rowIdx: indexOnPage, idx: 1 });
        }, 50);
      }

      setIsFetchingManually(false);
    } catch (error) {
      console.error('Error during onSuccess:', error);
      setIsFetchingManually(false);
    }
  };

  const onSubmit = async (values: CabangInput) => {
    const selectedRowId = rows[selectedRow]?.id;
    try {
      if (deleteMode) {
        if (selectedRowId) {
          dispatch(setProcessing());
          await deleteCabang(selectedRowId as unknown as string, {
            onSuccess: () => {
              setPopOver(false);
              setRows((prevRows) =>
                prevRows.filter((row) => row.id !== selectedRowId)
              );
              setSelectedRow(selectedRow - 1);
              gridRef?.current?.selectCell({ rowIdx: selectedRow - 1, idx: 1 });
            }
          });
        }
        return;
      }
      if (editMode === false) {
        dispatch(setProcessing());
        const newOrder = await createCabang(values, {
          onSuccess: (data: any) => onSuccess(data.newItem.id)
        });
        return;
      }

      if (selectedRowId) {
        dispatch(setProcessing());
        await updateCabang(
          { id: selectedRowId as unknown as number, fields: values },
          { onSuccess: () => onSuccess(selectedRowId) }
        );
      }
    } catch (error) {
      console.error('Error', error);
    } finally {
      dispatch(setProcessed());
    }
  };

  const onError = (errors: any) => {
    console.error('❌ Validation errors:', errors);
  };

  const onColumnResize = (index: number, width: number) => {
    const columnKey = columns[columnsOrder[index]].key;
    const newWidthMap = { ...columnsWidth, [columnKey]: width };
    setColumnsWidth(newWidthMap);

    if (resizeDebounceTimeout.current) {
      clearTimeout(resizeDebounceTimeout.current);
    }

    resizeDebounceTimeout.current = setTimeout(() => {
      saveGridConfig(
        String(session?.user?.id),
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
        String(session?.user?.id),
        'GridCabang',
        [...newOrder],
        columnsWidth
      );
      return newOrder;
    });
  };

  const handleAdd = () => {
    setPopOver(true);
    forms.reset();
    setEditMode(false);
    setDeleteMode(false);
  };
  const handleEdit = () => {
    if (selectedRow !== null) {
      const rowData = rows[selectedRow];
      forms.setValue('id', Number(rowData.id));
      forms.setValue('kodecabang', rowData.kodecabang);
      forms.setValue('nama', rowData.namacabang);
      forms.setValue('keterangan', rowData.keterangan);
      forms.setValue('statusaktif', Number(rowData.statusaktif));
      setPopOver(true);
      setDeleteMode(false);

      setEditMode(true);
    }
  };

  const handleDelete = async () => {
    if (selectedRow !== null) {
      const rowData = rows[selectedRow];
      const checkCabang = await checkCabangFn(rowData.id);
      if (checkCabang === true) {
        alert({
          title: 'DATA INI TIDAK DIIZINKAN UNTUK DIHAPUS!',
          variant: 'danger',
          submitText: 'ok'
        });
      } else {
        forms.setValue('kodecabang', rowData.kodecabang);
        forms.setValue('nama', rowData.namacabang);
        forms.setValue('keterangan', rowData.keterangan);
        forms.setValue('statusaktif', Number(rowData.statusaktif));
        setPopOver(true);
        setEditMode(false);
        setDeleteMode(true);
      }
    }
  };
  const handleView = () => {
    if (selectedRow !== null) {
      const rowData = rows[selectedRow];
      forms.setValue('kodecabang', rowData.kodecabang);
      forms.setValue('nama', rowData.namacabang);
      forms.setValue('keterangan', rowData.keterangan);
      forms.setValue('statusaktif', Number(rowData.statusaktif));
      setPopOver(true);
      setDeleteMode(true);
      setEditMode(false);
      setViewMode(true);
    }
  };
  const handleReport = async () => {
    const { page, limit, ...filtersWithoutLimit } = filters;
    const response = await getAllCabangFn(filtersWithoutLimit);
    const date = new Date();
    const formattedDate = `${date.getDate().toString().padStart(2, '0')}-${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}-${date.getFullYear()}`;
    if (response.data === null || response.data.length === 0) {
      alert({
        title: 'DATA TIDAK TERSEDIA!',
        variant: 'danger',
        submitText: 'ok'
      });
    } else {
      const reportRows = response.data.map((row: any) => ({
        ...row,
        judullaporan: 'Laporan Cabang',
        usercetak: session?.user?.username,
        glcetak: formattedDate,
        judul: 'PT.TRANSPORINDO AGUNG SEJAHTERA'
      }));
      dispatch(setReportData(reportRows));
      window.open('/reports/cabang', '_blank');
    }
  };

  const handleReportBySelect = async () => {
    if (checkedRows.size === 0) {
      alert({
        title: 'PILIH DATA YANG INGIN DI CETAK!',
        variant: 'danger',
        submitText: 'OK'
      });
      return;
    }

    const jsonCheckedRows = Array.from(checkedRows).map((id) => ({ id }));

    try {
      const response = await reportCabangBySelectFn(jsonCheckedRows);
      const date = new Date();
      const formattedDate = `${date.getDate().toString().padStart(2, '0')}-${(
        date.getMonth() + 1
      )
        .toString()
        .padStart(2, '0')}-${date.getFullYear()}`;

      const reportRows = response.map((row: any) => ({
        ...row,
        judullaporan: 'Laporan Cabang',
        usercetak: session?.user?.username,
        tglcetak: formattedDate,
        judul: 'PT.TRANSPORINDO AGUNG SEJAHTERA'
      }));

      dispatch(setReportData(reportRows));
      window.open('/reports/cabang', '_blank');
    } catch (error) {
      console.error('Error generating report:', error);
      alert({
        title: 'Failed to generate the report. Please try again.',
        variant: 'danger',
        submitText: 'ok'
      });
    }
  };

  const handleExport = async () => {
    try {
      const { page, limit, ...filtersWithoutLimit } = filters;
      const response = await exportCabangFn(filtersWithoutLimit);

      const link = document.createElement('a');
      const url = window.URL.createObjectURL(response);
      link.href = url;
      link.download = `laporan_cabang${Date.now()}.xlsx`;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting cabang data:', error);
    }
  };
  const handleExportBySelect = async () => {
    if (checkedRows.size === 0) {
      alert({
        title: 'PILIH DATA YANG INGIN DI CETAK!',
        variant: 'danger',
        submitText: 'OK'
      });
      return;
    }

    const jsonCheckedRows = Array.from(checkedRows).map((id) => ({ id }));
    try {
      const response = await exportCabangBySelectFn(jsonCheckedRows);

      const link = document.createElement('a');
      const url = window.URL.createObjectURL(response);
      link.href = url;
      link.download = `laporan_cabang${Date.now()}.xlsx`;
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting cabang data:', error);
      alert({
        title: 'Failed to generate the export. Please try again.',
        variant: 'danger',
        submitText: 'ok'
      });
    }
  };

  const handleClose = () => {
    setPopOver(false);
    setEditMode(false);
    setViewMode(false);
    setDeleteMode(false);
    forms.reset();
  };
  const saveGridConfig = async (
    userId: string,
    gridName: string,
    columnsOrder: number[],
    columnsWidth: { [key: string]: number }
  ) => {
    try {
      const response = await fetch('/api/savegrid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId,
          gridName,
          config: { columnsOrder, columnsWidth }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save grid configuration');
      }
    } catch (error) {
      console.error('Failed to save grid configuration:', error);
    }
  };
  const resetGridConfig = () => {
    const defaultColumnsOrder = columns.map((_, index) => index);
    const defaultColumnsWidth = columns.reduce(
      (acc, column) => {
        acc[column.key] = typeof column.width === 'number' ? column.width : 0;
        return acc;
      },
      {} as { [key: string]: number }
    );

    setColumnsOrder(defaultColumnsOrder);
    setColumnsWidth(defaultColumnsWidth);
    setContextMenu(null);
    setDataGridKey((prevKey) => prevKey + 1);

    gridRef?.current?.selectCell({ rowIdx: 0, idx: 0 });

    if (session?.user?.id) {
      saveGridConfig(
        session?.user?.id,
        'GridCabang',
        defaultColumnsOrder,
        defaultColumnsWidth
      );
    }
  };

  const loadGridConfig = async (userId: string, gridName: string) => {
    try {
      const response = await fetch(
        `/api/loadgrid?userId=${userId}&gridName=${gridName}`
      );
      if (!response.ok) {
        throw new Error('Failed to load grid configuration');
      }

      const { columnsOrder, columnsWidth }: GridConfig = await response.json();

      setColumnsOrder(
        columnsOrder && columnsOrder.length
          ? columnsOrder
          : columns.map((_, index) => index)
      );
      setColumnsWidth(
        columnsWidth && Object.keys(columnsWidth).length
          ? columnsWidth
          : columns.reduce(
            (acc, column) => ({
              ...acc,
              [column.key]: columnsWidth[column.key] || column.width
            }),
            {}
          )
      );
    } catch (error) {
      console.error('Failed to load grid configuration:', error);

      setColumnsOrder(columns.map((_, index) => index));

      setColumnsWidth(
        columns.reduce(
          (acc, column) => {
            acc[column.key] =
              typeof column.width === 'number' ? column.width : 0;
            return acc;
          },
          {} as { [key: string]: number }
        )
      );
    }
  };
  const handleContextMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    setContextMenu({ x: event.clientX, y: event.clientY });
  };
  const handleClickOutside = (event: MouseEvent) => {
    if (
      contextMenuRef.current &&
      !contextMenuRef.current.contains(event.target as Node)
    ) {
      setContextMenu(null);
    }
  };

  const orderedColumns = useMemo(() => {
    if (Array.isArray(columnsOrder) && columnsOrder.length > 0) {
      return columnsOrder
        .map((orderIndex) => columns[orderIndex])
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

  useEffect(() => {
    loadGridConfig(String(session?.user?.id), 'GridCabang');
  }, [session]);

  function getRowClass(row: Row) {
    const rowIndex = rows.findIndex((r) => r.id === row.id);
    return rowIndex === selectedRow ? 'selected-row' : '';
  }
  function rowKeyGetter(row: Row) {
    return row.id;
  }

  function EmptyRowsRenderer() {
    return (
      <div
        className="flex h-fit w-full items-center justify-center border border-l-0 border-t-0 border-blue-500 py-1"
        style={{ textAlign: 'center', gridColumn: '1/-1' }}
      >
        <p className="text-gray-400">NO ROWS DATA FOUND</p>
      </div>
    );
  }

  function LoadRowsRenderer() {
    return (
      <div
        className="flex h-full w-full items-center justify-center"
        style={{ textAlign: 'center', gridColumn: '1/-1' }}
      >
        <ImSpinner2 className="animate-spin text-3xl text-primary" />
      </div>
    );
  }

  useEffect(() => {
    setIsFirstLoad(true);
  }, []);
  useEffect(() => {
    if (isFirstLoad && gridRef.current && rows.length > 0) {
      setSelectedRow(0);
      gridRef.current.selectCell({ rowIdx: 0, idx: 1 });
      setIsFirstLoad(false);
      dispatch(setCabang(rows[0] as unknown as ICabang));
    }
  }, [rows, isFirstLoad, dispatch]);

  useEffect(() => {
    if (rows.length > 0 && selectedRow !== null) {
      const selectedRowData = rows[selectedRow];
      dispatch(setCabang(selectedRowData as unknown as ICabang));
    }
  }, [rows, selectedRow, dispatch]);

  useEffect(() => {
    if (!cabang || isFetchingManually) return;

    const newRows = cabang.data || [];

    setRows((prevRows) => {
      if (currentPage === 1 || filters !== prevFilters) {
        setCurrentPage(1);
        setFetchedPages(new Set([1]));
        return newRows;
      }

      if (!fetchedPages.has(currentPage)) {
        return [...prevRows, ...newRows];
      }

      return prevRows;
    });

    if (cabang.pagination.totalPages) {
      setTotalPages(cabang.pagination.totalPages);
    }

    setHasMore(newRows.length === filters.limit);
    setFetchedPages((prev) => new Set(prev).add(currentPage));
    setPrevFilters(filters);
  }, [cabang, currentPage, filters, isFetchingManually, prevFilters]);

  useEffect(() => {
    const preventScrollOnSpace = (event: KeyboardEvent) => {
      if (
        event.key === ' ' &&
        !(
          event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement
        )
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener('keydown', preventScrollOnSpace);

    return () => {
      document.removeEventListener('keydown', preventScrollOnSpace);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        forms.reset();
        setEditMode(false);
        setDeleteMode(false);
        setViewMode(false);
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [forms]);

  return (
    <div className={`flex h-[100%] w-full justify-center`}>
      <div className="flex h-[100%] w-full flex-col rounded-sm border border-border">
        <div
          className="
    flex h-[38px] w-full flex-row items-center rounded-t-sm border-b
    border-border bg-background-grid-header
    px-2
  "
        >
          <label htmlFor="" className="text-primary-text text-xs">
            SEARCH :
          </label>
          <div className="relative flex w-[200px] flex-row items-center">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e: any) => {
                handleInputChange(e);
              }}
              className="m-2 h-[28px] w-[200px] rounded-sm"
              placeholder="Type to search..."
            />
            {(filters.search !== '' || inputValue !== '') && (
              <Button
                type="button"
                variant="ghost"
                className="absolute right-2 text-gray-500 hover:bg-transparent"
                onClick={handleClearInput}
              >
                {/* UPDATE: Menggunakan tag img standar dari Vite */}
                <img src={IcClose} width={15} height={15} alt="close" />
              </Button>
            )}
          </div>
        </div>
        <DataGrid
          key={dataGridKey}
          ref={gridRef}
          columns={finalColumns}
          rows={rows}
          rowKeyGetter={rowKeyGetter}
          rowClass={getRowClass}
          onCellClick={handleCellClick}
          rowHeight={30}
          headerRowHeight={70}
          onColumnResize={onColumnResize}
          onColumnsReorder={onColumnsReorder}
          className={`${isDark ? 'rdg-dark' : 'rdg-light'} fill-grid`}
          onCellKeyDown={handleKeyDown}
          onScroll={handleScroll}
          renderers={{
            noRowsFallback: isLoadingCabang ? (
              <LoadRowsRenderer />
            ) : (
              <EmptyRowsRenderer />
            )
          }}
        />
        <div
          className="
    flex flex-row justify-between border border-x-0 border-b-0 border-border bg-background-grid-header p-2
  "
        >
          <ActionButton
            module="cabang"
            onAdd={handleAdd}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onView={handleView}
            dropdownMenus={[
              {
                label: 'Report',
                icon: <FaPrint />,
                className: 'bg-cyan-500 hover:bg-cyan-700',
                actions: [
                  {
                    label: 'REPORT ALL',
                    onClick: () => handleReport(),
                    className: 'bg-cyan-500 hover:bg-cyan-700'
                  },
                  {
                    label: 'REPORT BY SELECT',
                    onClick: () => handleReportBySelect(),
                    className: 'bg-cyan-500 hover:bg-cyan-700'
                  }
                ]
              },
              {
                label: 'Export',
                icon: <FaFileExport />,
                className: 'bg-green-600 hover:bg-green-700',
                actions: [
                  {
                    label: 'EXPORT ALL',
                    onClick: () => handleExport(),
                    className: 'bg-green-600 hover:bg-green-700'
                  },
                  {
                    label: 'EXPORT BY SELECT',
                    onClick: () => handleExportBySelect(),
                    className: 'bg-green-600 hover:bg-green-700'
                  }
                ]
              }
            ]}
          />
        </div>
        {contextMenu && (
          <div
            ref={contextMenuRef}
            style={{
              position: 'absolute',
              top: contextMenu.y - 60,
              left: contextMenu.x - 200,
              transform: 'translate(-50%, 0)',
              backgroundColor: 'white',
              boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
              padding: '8px',
              borderRadius: '4px',
              zIndex: 1000
            }}
          >
            <Button variant="default" onClick={resetGridConfig}>
              Reset
            </Button>
          </div>
        )}
      </div>
      <FormCabang
        popOver={popOver}
        setPopOver={setPopOver}
        forms={forms}
        handleClose={handleClose}
        onSubmit={forms.handleSubmit(onSubmit, onError)}
        isLoadingCreate={isLoadingCreate}
        isLoadingDelete={isLoadingDelete}
        viewMode={viewMode}
        deleteMode={deleteMode}
        isLoadingUpdate={isLoadingUpdate}
      />
    </div>
  );
};

export default GridCabang;