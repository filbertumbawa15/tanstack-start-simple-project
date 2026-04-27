import React, { useMemo, useRef, useState, useEffect } from 'react';
import 'react-data-grid/lib/styles.scss'; // pastikan tetap .css
import DataGrid, { Column } from 'react-data-grid';
import ActionButton from 'src/components/custom-ui/ActionButton';
import { FaFileExport, FaPrint, FaSort, FaSortDown, FaSortUp } from 'react-icons/fa6';
import { ImSpinner2 } from 'react-icons/im';
import { Checkbox } from 'src/components/ui/checkbox';

// --- IMPORT TANSTACK QUERY & KOMPONEN CUSTOM ---
import { useQuery, useQueryClient } from '@tanstack/react-query';
import FilterOptions from 'src/components/custom-ui/FilterOptions';
import FilterInput from 'src/components/custom-ui/FilterInput';
import { api } from 'lib/utils/AxiosInstance';
import { Input } from 'src/components/ui/input';
import { FaTimes } from 'react-icons/fa';
import { IKegiatan, kegiatanFilters } from 'lib/types/kegiatan.type';
import { highlightText } from 'src/components/custom-ui/HighlightText';
import { buildQueryParams } from 'lib/utils';
import { useStore } from '@tanstack/react-store';
import { filterStore } from 'src/lib/store/filterStore';
import { useGetAllKegiatan } from 'lib/server/useKegiatan';
import { Button } from 'src/components/ui/button';
import { IFilterKegiatan } from 'src/lib/types/kegiatan.type';

const GridKegiatan = () => {
  const queryClient = useQueryClient();
  const inputColRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const globalFilters = useStore(filterStore, (state) => state);
  const onReload = useStore(filterStore, (state) => state.onReload);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    filters: {
      ...kegiatanFilters,
      tgldari: globalFilters.tgldari,
      tglsampai: globalFilters.tglsampai,
    },
    search: '',
    sortBy: 'created_at',
    sortDirection: 'desc'
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  const [rows, setRows] = useState<IKegiatan[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [fetchedPages, setFetchedPages] = useState<Set<number>>(new Set());
  const [hasMore, setHasMore] = useState(true);
  const [inputValue, setInputValue] = useState<string>('');

  useEffect(() => {
    if (!onReload) return;
    const aiData = globalFilters.aiPayload;

    setFilters((prev) => {
      const aiFilters = (aiData?.filters || {}) as Partial<IFilterKegiatan>;
      const mergedFilters = {
        ...prev.filters,
        tgldari: globalFilters.tgldari,
        tglsampai: globalFilters.tglsampai,
        ...aiFilters
      };


      return {
        ...prev,
        page: 1,
        search: aiData?.search !== undefined ? aiData.search : prev.search,
        filters: mergedFilters,
        sortBy: aiData?.sort?.sortBy || prev.sortBy,
        sortDirection: aiData?.sort?.sortDirection || prev.sortDirection,
      };
    }
    );
    queryClient.invalidateQueries({ queryKey: ['kegiatanList'] });
    setRows([]);
    setFetchedPages(new Set());

    filterStore.setState((state) => ({ ...state, onReload: false, aiPayload: undefined, }));
  }, [onReload, queryClient, globalFilters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data: responseData, isLoading, isFetching, isError, error } = useGetAllKegiatan(debouncedFilters);

  const isFetchingNextPage = isFetching && rows.length > 0;

  useEffect(() => {
    if (!responseData) return;

    const newRows = responseData.data || [];
    if (responseData.pagination?.totalPages) {
      setTotalPages(responseData.pagination.totalPages);
    }

    setHasMore(newRows.length === debouncedFilters.limit);

    setRows((prevRows) => {
      if (debouncedFilters.page === 1) {
        setFetchedPages(new Set());
        return newRows;
      }
      if (!fetchedPages.has(debouncedFilters.page)) {
        return [...prevRows, ...newRows];
      }
      return prevRows;
    });
    setFetchedPages((prev) => new Set(prev).add(debouncedFilters.page));
  }, [responseData, debouncedFilters.page, debouncedFilters.limit]);

  const handleColumnFilterChange = (colKey: keyof typeof filters.filters, value: string) => {
    queryClient.cancelQueries({ queryKey: ['kegiatanList'] });
    setFilters((prev) => ({
      ...prev,
      search: '',
      filters: {
        ...prev.filters,
        [colKey]: value
      },
      page: 1,
    }));
    setTimeout(() => {
      const inputElement = inputColRefs.current[colKey];
      if (inputElement) inputElement.focus();
    }, 50);

    setInputValue('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setInputValue(searchValue);
    queryClient.cancelQueries({ queryKey: ['kegiatanList'] });

    setFilters((prev) => ({
      ...prev,
      search: searchValue,
      filters: {
        ...kegiatanFilters,
        tgldari: globalFilters.tgldari,
        tglsampai: globalFilters.tglsampai,
      },
      page: 1,
    }));
    setRows([]);
    setFetchedPages(new Set());
  };

  const handleClearColumnFilter = (colKey: keyof typeof filters.filters) => {
    queryClient.cancelQueries({ queryKey: ['kegiatanList'] });
    setFilters((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        [colKey]: ''
      },
      search: '',
      page: 1,
    })
    );
  };

  const handleSort = (columnKey: string) => {
    queryClient.cancelQueries({ queryKey: ['kegiatanList'] });

    setFilters((prev) => {
      const isSameColumn = prev.sortBy === columnKey;
      const newDirection = isSameColumn && prev.sortDirection === 'asc' ? 'desc' : 'asc';

      return {
        ...prev,
        sortBy: columnKey,
        sortDirection: newDirection,
        page: 1,
      };
    });
    setRows([]);
    setFetchedPages(new Set());
  };

  const handleClearInput = () => {
    setFilters((prev) => ({
      ...prev,
      filters: {
        ...kegiatanFilters,
        tgldari: globalFilters.tgldari,
        tglsampai: globalFilters.tglsampai,
      },
      search: '',
      page: 1
    }));
    setInputValue('');
  };

  function isAtBottom(event: React.UIEvent<HTMLDivElement>): boolean {
    const { currentTarget } = event;
    if (!currentTarget) return false;
    return (
      currentTarget.scrollTop + currentTarget.clientHeight >=
      currentTarget.scrollHeight - 2
    );
  }

  async function handleScroll(event: React.UIEvent<HTMLDivElement>) {
    if (isLoading || !hasMore || rows.length === 0) return;

    if (isAtBottom(event)) {
      const nextPage = debouncedFilters.page + 1;

      if (nextPage <= totalPages && !fetchedPages.has(nextPage)) {
        setFilters((prev) => ({ ...prev, page: nextPage }));
      }
    }
  }

  const CustomImage = ({ initialSrc, alt, onClick }: any) => {
    const defaultImageUrl = "https://apidummycrm.transporindo.com/uploads/default-image.jpg";
    const [imgSrc, setImgSrc] = useState(initialSrc);

    const handleImageError = () => {
      if (imgSrc !== defaultImageUrl) {
        setImgSrc(defaultImageUrl);
      }
    };

    return (
      <img
        src={imgSrc}
        alt={alt}
        width={30}
        height={30}
        className={`h-[30px] cursor-zoom-in object-cover w-[30px]${imgSrc === defaultImageUrl ? 'pointer-events-none' : ''
          }`}
        onClick={imgSrc !== defaultImageUrl ? onClick : undefined}
        onError={handleImageError}
        onErrorCapture={handleImageError}
      />
    );
  };

  // --- DEFINISI KOLOM ---
  const columns = useMemo((): Column<IKegiatan>[] => {
    return [
      {
        key: 'nomor',
        name: 'NO',
        width: 50,
        frozen: true,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full flex-col items-center gap-1">
            <div className="headers-cell h-[50%] items-center justify-center text-center">
              <p className="text-sm font-normal">No.</p>
            </div>
            <div
              className="flex h-[50%] w-full cursor-pointer items-center justify-center"
              onClick={handleClearInput}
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
        frozen: true,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div className="headers-cell h-[50%]"></div>
            <div className="flex h-[50%] w-full items-center justify-center">
              <Checkbox id="header-checkbox" className="mb-2" />
            </div>
          </div>
        ),
        renderCell: ({ row }: any) => (
          <div className="flex h-full items-center justify-center">
            <Checkbox
              id={`row-checkbox-${row.id}`}
            />
          </div>
        )
      },

      {
        key: 'namashipper',
        name: 'NAMA SHIPPER',
        resizable: true,
        draggable: true,
        width: 250,
        frozen: true,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
            >
              <p
                className={`text-sm ${filters.sortBy === 'namashipper' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Nama Shipper
              </p>
              <div className="ml-2">
                {filters.sortBy === 'namashipper' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'namashipper' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="namashipper"
                value={filters.filters.namashipper || ''}
                onChange={(value) =>
                  handleColumnFilterChange('namashipper', value)
                }
                onClear={() => handleClearColumnFilter('namashipper')}
                inputRef={(el) => {
                  inputColRefs.current['namashipper'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.namashipper || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.namashipper || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'status_historydormant',
        name: 'IS DORMANT',
        resizable: true,
        draggable: true,
        width: 110,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
            // onContextMenu={handleContextMenu}
            >
              <p className="text-sm font-normal">IS DORMANT</p>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterOptions
                endpoint="parameter"
                value="id"
                label="text"
                filterBy={{ grp: 'STATUS BENAR' }}
                onChange={(value) =>
                  handleColumnFilterChange('status_historydormant', value)
                } // Menangani perubahan nilai di parent
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const memoData = props.row.status_historydormant
            ? JSON.parse(props.row.status_historydormant)
            : null;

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
                  title={memoData.MEMO}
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
        key: 'tgl',
        name: 'TGL',
        resizable: true,
        draggable: true,
        width: 100,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('tgl')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'tgl' ? 'font-bold' : 'font-normal'
                  }`}
              >
                Tgl
              </p>
              <div className="ml-2">
                {filters.sortBy === 'tgl' && filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'tgl' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="tgl"
                value={filters.filters.tgl || ''}
                onChange={(value) => handleColumnFilterChange('tgl', value)}
                onClear={() => handleClearColumnFilter('tgl')}
                inputRef={(el) => {
                  inputColRefs.current['tgl'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.tgl || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(props.row.tgl || '', filters.search, columnFilter)}
            </div>
          );
        }
      },

      {
        key: 'namamarketing',
        name: 'NAMA MARKETING',
        resizable: true,
        draggable: true,
        width: 250,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('namamarketing')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'namamarketing'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                Nama Marketing
              </p>
              <div className="ml-2">
                {filters.sortBy === 'namamarketing' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'namamarketing' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="namamarketing"
                value={filters.filters.namamarketing || ''}
                onChange={(value) =>
                  handleColumnFilterChange('namamarketing', value)
                }
                onClear={() => handleClearColumnFilter('namamarketing')}
                inputRef={(el) => {
                  inputColRefs.current['namamarketing'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.namamarketing || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.namamarketing || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'keterangantahapan',
        name: 'KETERANGAN TAHAPAN',
        resizable: true,
        draggable: true,
        width: 380,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('keterangantahapan')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'keterangantahapan'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                Keterangan Tahapan
              </p>
              <div className="ml-2">
                {filters.sortBy === 'keterangantahapan' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'keterangantahapan' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="keterangantahapan"
                value={filters.filters.keterangantahapan || ''}
                onChange={(value) =>
                  handleColumnFilterChange('keterangantahapan', value)
                }
                onClear={() => handleClearColumnFilter('keterangantahapan')}
                inputRef={(el) => {
                  inputColRefs.current['keterangantahapan'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.keterangantahapan || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.keterangantahapan || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'tujuanvisit',
        name: 'TUJUAN VISIT',
        resizable: true,
        draggable: true,
        width: 150,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
            // onContextMenu={handleContextMenu}
            >
              <p className="text-sm font-normal">Tujuan Visit</p>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterOptions
                endpoint="parameter"
                value="id"
                label="text"
                filterBy={{ grp: 'TUJUAN VISIT' }}
                onChange={(value) =>
                  handleColumnFilterChange('tujuanvisit', value)
                } // Menangani perubahan nilai di parent
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const memoData = props.row.tujuanvisit
            ? JSON.parse(props.row.tujuanvisit)
            : null;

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
                  title={memoData.MEMO}
                >
                  <p style={{ fontSize: '13px' }}>{memoData.SINGKATAN}</p>
                </div>
              </div>
            );
          }
          return <div className="text-xs text-gray-500"></div>;
        }
      },

      {
        key: 'statustercapai',
        name: 'STATUS TERCAPAI',
        resizable: true,
        draggable: true,
        width: 150,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
            // onContextMenu={handleContextMenu}
            >
              <p className="text-sm font-normal">Status Tercapai</p>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterOptions
                endpoint="parameter"
                value="id"
                label="text"
                filterBy={{ grp: 'STATUS BENAR' }}
                onChange={(value) =>
                  handleColumnFilterChange('statustercapai', value)
                } // Menangani perubahan nilai di parent
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const memoData = props.row.statustercapaimemo
            ? JSON.parse(props.row.statustercapaimemo)
            : null;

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
                  title={memoData.MEMO}
                >
                  <p style={{ fontSize: '13px' }}>{memoData.SINGKATAN}</p>
                </div>
              </div>
            );
          }
          return <div className="text-xs text-gray-500"></div>;
        }
      },

      {
        key: 'kendalakunjungan',
        name: 'KENDALA KUNJUNGAN',
        resizable: true,
        draggable: true,
        width: 250,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('kendalakunjungan')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'kendalakunjungan'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                KENDALA KUNJUNGAN
              </p>
              <div className="ml-2">
                {filters.sortBy === 'kendalakunjungan' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'kendalakunjungan' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="kendalakunjungan"
                value={filters.filters.kendalakunjungan || ''}
                onChange={(value) =>
                  handleColumnFilterChange('kendalakunjungan', value)
                }
                onClear={() => handleClearColumnFilter('kendalakunjungan')}
                inputRef={(el) => {
                  inputColRefs.current['kendalakunjungan'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.kendalakunjungan || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.kendalakunjungan || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'informasikunjungan',
        name: 'INFORMASI KUNJUNGAN',
        resizable: true,
        draggable: true,
        width: 250,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('informasikunjungan')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'informasikunjungan'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                INFORMASI KUNJUNGAN
              </p>
              <div className="ml-2">
                {filters.sortBy === 'informasikunjungan' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'informasikunjungan' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="informasikunjungan"
                value={filters.filters.informasikunjungan || ''}
                onChange={(value) =>
                  handleColumnFilterChange('informasikunjungan', value)
                }
                onClear={() => handleClearColumnFilter('informasikunjungan')}
                inputRef={(el) => {
                  inputColRefs.current['informasikunjungan'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.informasikunjungan || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.informasikunjungan || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'angkadibahas',
        name: 'ANGKA YANG DIBAHAS',
        resizable: true,
        draggable: true,
        width: 250,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('angkadibahas')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'angkadibahas'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                ANGKA DIBAHAS
              </p>
              <div className="ml-2">
                {filters.sortBy === 'angkadibahas' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'angkadibahas' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="angkadibahas"
                value={filters.filters.angkadibahas || ''}
                onChange={(value) =>
                  handleColumnFilterChange('angkadibahas', value)
                }
                onClear={() => handleClearColumnFilter('angkadibahas')}
                inputRef={(el) => {
                  inputColRefs.current['angkadibahas'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.angkadibahas || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.angkadibahas || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'penawaran_nobukti',
        name: 'NO BUKTI PENAWARAN HARGA',
        resizable: true,
        draggable: true,
        width: 250,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('penawaran_nobukti')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'penawaran_nobukti'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                NO BUKTI PENAWARAN HARGA
              </p>
              <div className="ml-2">
                {filters.sortBy === 'penawaran_nobukti' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'penawaran_nobukti' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="penawaran_nobukti"
                value={filters.filters.penawaran_nobukti || ''}
                onChange={(value) =>
                  handleColumnFilterChange('penawaran_nobukti', value)
                }
                onClear={() => handleClearColumnFilter('penawaran_nobukti')}
                inputRef={(el) => {
                  inputColRefs.current['penawaran_nobukti'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.penawaran_nobukti || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.penawaran_nobukti || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'statusapproval',
        name: 'STATUS APPROVAL',
        resizable: true,
        draggable: true,
        width: 150,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
            // onContextMenu={handleContextMenu}
            >
              <p className="text-sm font-normal">Status Approval</p>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterOptions
                endpoint="parameter"
                value="id"
                label="text"
                filterBy={{ grp: 'STATUS APPROVAL' }}
                onChange={(value) =>
                  handleColumnFilterChange('statusapproval', value)
                } // Menangani perubahan nilai di parent
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const memoData = props.row.statusapproval
            ? JSON.parse(props.row.statusapproval)
            : null;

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
                  title={memoData.MEMO}
                >
                  <p style={{ fontSize: '13px' }}>{memoData.SINGKATAN}</p>
                </div>
              </div>
            );
          }
          return <div className="text-xs text-gray-500"></div>;
        }
      },

      {
        key: 'alamatkunjungan',
        name: 'ALAMAT KUNJUNGAN',
        resizable: true,
        draggable: true,
        width: 500,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('alamatkunjungan')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'alamatkunjungan'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                ALAMAT KUNJUNGAN
              </p>
              <div className="ml-2">
                {filters.sortBy === 'alamatkunjungan' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'alamatkunjungan' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="alamatkunjungan"
                value={filters.filters.alamatkunjungan || ''}
                onChange={(value) =>
                  handleColumnFilterChange('alamatkunjungan', value)
                }
                onClear={() => handleClearColumnFilter('alamatkunjungan')}
                inputRef={(el) => {
                  inputColRefs.current['alamatkunjungan'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.alamatkunjungan || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.alamatkunjungan || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'jamkunjungan',
        name: 'JAM KUNJUNGAN',
        resizable: true,
        draggable: true,
        width: 150,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('jamkunjungan')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'jamkunjungan'
                  ? 'font-bold'
                  : 'font-normal'
                  }`}
              >
                Jam Kunjungan
              </p>
              <div className="ml-2">
                {filters.sortBy === 'jamkunjungan' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'jamkunjungan' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="jamkunjungan"
                value={filters.filters.jamkunjungan || ''}
                onChange={(value) =>
                  handleColumnFilterChange('jamkunjungan', value)
                }
                onClear={() => handleClearColumnFilter('jamkunjungan')}
                inputRef={(el) => {
                  inputColRefs.current['jamkunjungan'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.jamkunjungan || '';
          const formattedValue = props.row.jamkunjungan;
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                formattedValue?.toString() || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      // {
      //   key: 'invoice_nobukti',
      //   name: 'INVOICE NO BUKTI',
      //   resizable: true,
      //   draggable: true,
      //   width: 250,
      //   headerCellClass: 'column-headers',
      //   renderHeaderCell: () => (
      //     <div className="flex h-full cursor-pointer flex-col items-center gap-1">
      //       <div
      //         className="headers-cell h-[50%]"
      //         onClick={() => handleSort('invoice_nobukti')}
      //         onContextMenu={handleContextMenu}
      //       >
      //         <p
      //           className={`text-sm ${filters.sortBy === 'invoice_nobukti'
      //             ? 'font-bold'
      //             : 'font-normal'
      //             }`}
      //         >
      //           INVOICE NO BUKTI
      //         </p>
      //         <div className="ml-2">
      //           {filters.sortBy === 'invoice_nobukti' &&
      //             filters.sortDirection === 'asc' ? (
      //             <FaSortUp className="font-bold" />
      //           ) : filters.sortBy === 'invoice_nobukti' &&
      //             filters.sortDirection === 'desc' ? (
      //             <FaSortDown className="font-bold" />
      //           ) : (
      //             <FaSort className="text-zinc-400" />
      //           )}
      //         </div>
      //       </div>
      //       <div className="relative h-[50%] w-full px-1">
      //         <Input
      //           ref={(el) => {
      //             inputColRefs.current['invoice_nobukti'] = el;
      //           }}
      //           className="filter-input z-[999999] h-8 rounded-none"
      //           value={filters.filters.invoice_nobukti || ''}
      //           onChange={(e) =>
      //             handleColumnFilterChange('invoice_nobukti', e.target.value)
      //           }
      //         />
      //         {filters.filters.invoice_nobukti && (
      //           <button
      //             className="absolute right-2 top-2 text-xs text-gray-500"
      //             onClick={() =>
      //               handleColumnFilterChange('invoice_nobukti', '')
      //             }
      //             type="button"
      //           >
      //             <FaTimes />
      //           </button>
      //         )}
      //       </div>
      //     </div>
      //   ),
      //   renderCell: (props: any) => {
      //     const columnFilter = filters.filters.invoice_nobukti || '';
      //     return (
      //       <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
      //         {highlightText(
      //           props.row.invoice_nobukti || '',
      //           filters.search,
      //           columnFilter
      //         )}
      //       </div>
      //     );
      //   }
      // },

      // {
      //   key: 'invoice_tglcetak',
      //   name: 'TGL CETAK INVOICE',
      //   resizable: true,
      //   draggable: true,
      //   width: 200,
      //   headerCellClass: 'column-headers',
      //   renderHeaderCell: () => (
      //     <div className="flex h-full cursor-pointer flex-col items-center gap-1">
      //       <div
      //         className="headers-cell h-[50%]"
      //         onClick={() => handleSort('invoice_tglcetak')}
      //         onContextMenu={handleContextMenu}
      //       >
      //         <p
      //           className={`text-sm ${filters.sortBy === 'invoice_tglcetak'
      //             ? 'font-bold'
      //             : 'font-normal'
      //             }`}
      //         >
      //           TGL CETAK INVOICE
      //         </p>
      //         <div className="ml-2">
      //           {filters.sortBy === 'invoice_tglcetak' &&
      //             filters.sortDirection === 'asc' ? (
      //             <FaSortUp className="font-bold" />
      //           ) : filters.sortBy === 'invoice_tglcetak' &&
      //             filters.sortDirection === 'desc' ? (
      //             <FaSortDown className="font-bold" />
      //           ) : (
      //             <FaSort className="text-zinc-400" />
      //           )}
      //         </div>
      //       </div>
      //       <div className="relative h-[50%] w-full px-1">
      //         <Input
      //           ref={(el) => {
      //             inputColRefs.current['invoice_tglcetak'] = el;
      //           }}
      //           className="filter-input z-[999999] h-8 rounded-none"
      //           value={filters.filters.invoice_tglcetak || ''}
      //           onChange={(e) =>
      //             handleColumnFilterChange('invoice_tglcetak', e.target.value)
      //           }
      //         />
      //         {filters.filters.invoice_tglcetak && (
      //           <button
      //             className="absolute right-2 top-2 text-xs text-gray-500"
      //             onClick={() =>
      //               handleColumnFilterChange('invoice_tglcetak', '')
      //             }
      //             type="button"
      //           >
      //             <FaTimes />
      //           </button>
      //         )}
      //       </div>
      //     </div>
      //   ),
      //   renderCell: (props: any) => {
      //     const columnFilter = filters.filters.invoice_tglcetak || '';
      //     return (
      //       <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
      //         {highlightText(
      //           props.row.invoice_tglcetak || '',
      //           filters.search,
      //           columnFilter
      //         )}
      //       </div>
      //     );
      //   }
      // },

      // {
      //   key: 'invoice_piutang',
      //   name: 'PIUTANG NOBUKTI INVOICE',
      //   resizable: true,
      //   draggable: true,
      //   width: 350,
      //   headerCellClass: 'column-headers',
      //   renderHeaderCell: () => (
      //     <div className="flex h-full cursor-pointer flex-col items-center gap-1">
      //       <div
      //         className="headers-cell h-[50%]"
      //         onClick={() => handleSort('invoice_piutang')}
      //         onContextMenu={handleContextMenu}
      //       >
      //         <p
      //           className={`text-sm ${filters.sortBy === 'invoice_piutang'
      //             ? 'font-bold'
      //             : 'font-normal'
      //             }`}
      //         >
      //           PIUTANG NOBUKTI INVOICE
      //         </p>
      //         <div className="ml-2">
      //           {filters.sortBy === 'invoice_piutang' &&
      //             filters.sortDirection === 'asc' ? (
      //             <FaSortUp className="font-bold" />
      //           ) : filters.sortBy === 'invoice_piutang' &&
      //             filters.sortDirection === 'desc' ? (
      //             <FaSortDown className="font-bold" />
      //           ) : (
      //             <FaSort className="text-zinc-400" />
      //           )}
      //         </div>
      //       </div>
      //       <div className="relative h-[50%] w-full px-1">
      //         <Input
      //           ref={(el) => {
      //             inputColRefs.current['invoice_piutang'] = el;
      //           }}
      //           className="filter-input z-[999999] h-8 rounded-none"
      //           value={filters.filters.invoice_piutang || ''}
      //           onChange={(e) =>
      //             handleColumnFilterChange('invoice_piutang', e.target.value)
      //           }
      //         />
      //         {filters.filters.invoice_piutang && (
      //           <button
      //             className="absolute right-2 top-2 text-xs text-gray-500"
      //             onClick={() =>
      //               handleColumnFilterChange('invoice_piutang', '')
      //             }
      //             type="button"
      //           >
      //             <FaTimes />
      //           </button>
      //         )}
      //       </div>
      //     </div>
      //   ),
      //   renderCell: (props: any) => {
      //     const columnFilter = filters.filters.invoice_piutang || '';
      //     return (
      //       <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
      //         {highlightText(
      //           props.row.invoice_piutang || '',
      //           filters.search,
      //           columnFilter
      //         )}
      //       </div>
      //     );
      //   }
      // },

      // {
      //   key: 'invoice_top',
      //   name: 'TOP INVOICE',
      //   resizable: true,
      //   draggable: true,
      //   width: 150,
      //   headerCellClass: 'column-headers',
      //   renderHeaderCell: () => (
      //     <div className="flex h-full cursor-pointer flex-col items-center gap-1">
      //       <div
      //         className="headers-cell h-[50%]"
      //         onClick={() => handleSort('invoice_top')}
      //         onContextMenu={handleContextMenu}
      //       >
      //         <p
      //           className={`text-sm ${filters.sortBy === 'invoice_top' ? 'font-bold' : 'font-normal'
      //             }`}
      //         >
      //           TOP INVOICE
      //         </p>
      //         <div className="ml-2">
      //           {filters.sortBy === 'invoice_top' &&
      //             filters.sortDirection === 'asc' ? (
      //             <FaSortUp className="font-bold" />
      //           ) : filters.sortBy === 'invoice_top' &&
      //             filters.sortDirection === 'desc' ? (
      //             <FaSortDown className="font-bold" />
      //           ) : (
      //             <FaSort className="text-zinc-400" />
      //           )}
      //         </div>
      //       </div>
      //       <div className="relative h-[50%] w-full px-1">
      //         <Input
      //           ref={(el) => {
      //             inputColRefs.current['invoice_top'] = el;
      //           }}
      //           className="filter-input z-[999999] h-8 rounded-none"
      //           value={filters.filters.invoice_top || ''}
      //           onChange={(e) =>
      //             handleColumnFilterChange('invoice_top', e.target.value)
      //           }
      //         />
      //         {filters.filters.invoice_top && (
      //           <button
      //             className="absolute right-2 top-2 text-xs text-gray-500"
      //             onClick={() => handleColumnFilterChange('invoice_top', '')}
      //             type="button"
      //           >
      //             <FaTimes />
      //           </button>
      //         )}
      //       </div>
      //     </div>
      //   ),
      //   renderCell: (props: any) => {
      //     const columnFilter = filters.filters.invoice_top || '';
      //     return (
      //       <div className="m-0 flex h-full cursor-pointer items-center justify-end p-0 text-sm">
      //         {highlightText(
      //           props.row.invoice_top || '',
      //           filters.search,
      //           columnFilter
      //         )}
      //       </div>
      //     );
      //   }
      // },

      // {
      //   key: 'invoice_nominal',
      //   name: 'NOMINAL INVOICE',
      //   resizable: true,
      //   draggable: true,
      //   width: 300,
      //   headerCellClass: 'column-headers',
      //   renderHeaderCell: () => (
      //     <div className="flex h-full cursor-pointer flex-col items-center gap-1">
      //       <div
      //         className="headers-cell h-[50%]"
      //         onClick={() => handleSort('invoice_nominal')}
      //         onContextMenu={handleContextMenu}
      //       >
      //         <p
      //           className={`text-sm ${filters.sortBy === 'invoice_nominal'
      //             ? 'font-bold'
      //             : 'font-normal'
      //             }`}
      //         >
      //           NOMINAL INVOICE
      //         </p>
      //         <div className="ml-2">
      //           {filters.sortBy === 'invoice_nominal' &&
      //             filters.sortDirection === 'asc' ? (
      //             <FaSortUp className="font-bold" />
      //           ) : filters.sortBy === 'invoice_nominal' &&
      //             filters.sortDirection === 'desc' ? (
      //             <FaSortDown className="font-bold" />
      //           ) : (
      //             <FaSort className="text-zinc-400" />
      //           )}
      //         </div>
      //       </div>
      //       <div className="relative h-[50%] w-full px-1">
      //         <Input
      //           ref={(el) => {
      //             inputColRefs.current['invoice_nominal'] = el;
      //           }}
      //           className="filter-input z-[999999] h-8 rounded-none"
      //           value={filters.filters.invoice_nominal || ''}
      //           onChange={(e) =>
      //             handleColumnFilterChange('invoice_nominal', e.target.value)
      //           }
      //         />
      //         {filters.filters.invoice_nominal && (
      //           <button
      //             className="absolute right-2 top-2 text-xs text-gray-500"
      //             onClick={() =>
      //               handleColumnFilterChange('invoice_nominal', '')
      //             }
      //             type="button"
      //           >
      //             <FaTimes />
      //           </button>
      //         )}
      //       </div>
      //     </div>
      //   ),
      //   renderCell: (props: any) => {
      //     const columnFilter = filters.filters.invoice_nominal || '';
      //     return (
      //       <div className="m-0 flex h-full cursor-pointer items-center justify-end p-0 text-sm">
      //         {highlightText(
      //           formatCurrency(props.row.invoice_nominal)?.toString() || '',
      //           filters.search,
      //           columnFilter
      //         )}
      //       </div>
      //     );
      //   }
      // },

      {
        key: 'lampiran',
        name: 'Lampiran',
        resizable: true,
        minWidth: 10,
        draggable: true,
        headerCellClass: 'column-headers',
        width: 150,
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              // onContextMenu={handleContextMenu}
              onClick={() => handleSort('lampiran')}
            >
              <p
                className={`text-sm ${filters.sortBy === 'lampiran' ? 'font-bold' : 'font-normal'
                  }`}
              >
                LAMPIRAN
              </p>
              <div className="ml-2">
                {filters.sortBy === 'lampiran' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'lampiran' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1"></div>
          </div>
        ),
        renderCell: (props: any) => {
          // Default image filename dan URL
          const defaultImage = 'default-image.png';
          const defaultImageUrl = 'https://apidummycrm.transporindo.com/uploads/default-image.jpg';

          console.log(defaultImageUrl);

          let lampiranArray: string[] = [];
          // Cek apakah props.row.lampiran kosong atau berupa string kosong (misal '[]')
          if (props?.row?.lampiran === '[]' || !props?.row?.lampiran) {
            lampiranArray = [defaultImage];
          } else {
            // Parsing data JSON atau anggap sebagai satu item jika parsing gagal
            try {
              lampiranArray = JSON.parse(props?.row?.lampiran);
            } catch (error) {
              lampiranArray = [props?.row?.lampiran];
            }
          }

          // Map untuk membentuk array objek gambar
          const imagesArray = lampiranArray.map((img: string, idx: number) => {
            const imageSrc = img
              ? `https://apidummycrm.transporindo.com/uploads/${img}`
              : defaultImageUrl;
            return {
              src: imageSrc,
              alt: `foto-${idx}`,
              downloadUrl: imageSrc
            };
          });

          const pdfThumbnailUrl =
            'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/1200px-PDF_file_icon.svg.png';

          return (
            <div className="m-0 flex flex-row flex-wrap items-center justify-start gap-2 text-sm">
              {imagesArray.map((image, idx) => {
                // Pastikan image.src bukan undefined sebelum digunakan
                if (!image.src) {
                  return null;
                }

                // Deteksi apakah file adalah PDF
                const isPdf = image.src.toLowerCase().endsWith('.pdf');

                // Tentukan URL yang akan ditampilkan (thumbnail)
                const displayUrl = isPdf ? pdfThumbnailUrl : image.src;

                // Simpan URL asli untuk unduhan atau pembukaan di tab baru
                const downloadUrl = image.src;
                return (
                  <React.Fragment key={idx}>
                    {isPdf ? (
                      // Jika file adalah PDF, tampilkan thumbnail statis dengan link unduhan
                      <a
                        href={downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={displayUrl}
                          alt="pdf-document"
                          className="pointer-events-none h-[25px] w-[25px] cursor-zoom-in object-cover"
                        />
                      </a>
                    ) : (
                      // Jika file adalah gambar, gunakan komponen CustomImage
                      <CustomImage
                        initialSrc={displayUrl}
                        alt={image.alt}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          );
        }
      },

      {
        key: 'keterangan',
        name: 'KETERANGAN',
        resizable: true,
        draggable: true,
        width: 750,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('keterangan')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'keterangan' ? 'font-bold' : 'font-normal'
                  }`}
              >
                KETERANGAN
              </p>
              <div className="ml-2">
                {filters.sortBy === 'keterangan' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'keterangan' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="keterangan"
                value={filters.filters.keterangan || ''}
                onChange={(value) =>
                  handleColumnFilterChange('keterangan', value)
                }
                onClear={() => handleClearColumnFilter('keterangan')}
                inputRef={(el) => {
                  inputColRefs.current['keterangan'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.keterangan || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.keterangan?.toString() || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'namacabang',
        name: 'CABANG',
        resizable: true,
        draggable: true,
        width: 130,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('namacabang')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'namacabang' ? 'font-bold' : 'font-normal'
                  }`}
              >
                CABANG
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
                onClear={() => handleClearColumnFilter('namacabang')}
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
                props.row.namacabang?.toString() || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'modifiedby',
        name: 'MODIFIED BY',
        resizable: true,
        draggable: true,
        width: 250,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              // onContextMenu={handleContextMenu}
              onClick={() => handleSort('modifiedby')}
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
                onClear={() => handleClearColumnFilter('modifiedby')}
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
        key: 'nobukti',
        name: 'NO BUKTI',
        resizable: true,
        draggable: true,
        width: 230,
        headerCellClass: 'column-headers',
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              onClick={() => handleSort('nobukti')}
            // onContextMenu={handleContextMenu}
            >
              <p
                className={`text-sm ${filters.sortBy === 'nobukti' ? 'font-bold' : 'font-normal'
                  }`}
              >
                No Bukti
              </p>
              <div className="ml-2">
                {filters.sortBy === 'nobukti' &&
                  filters.sortDirection === 'asc' ? (
                  <FaSortUp className="font-bold" />
                ) : filters.sortBy === 'nobukti' &&
                  filters.sortDirection === 'desc' ? (
                  <FaSortDown className="font-bold" />
                ) : (
                  <FaSort className="text-zinc-400" />
                )}
              </div>
            </div>
            <div className="relative h-[50%] w-full px-1">
              <FilterInput
                colKey="nobukti"
                value={filters.filters.nobukti || ''}
                onChange={(value) => handleColumnFilterChange('nobukti', value)}
                onClear={() => handleClearColumnFilter('nobukti')}
                inputRef={(el) => {
                  inputColRefs.current['nobukti'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.nobukti || '';
          return (
            <div className="m-0 flex h-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.nobukti || '',
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'created_at',
        name: 'CREATED AT',
        resizable: true,
        draggable: true,
        headerCellClass: 'column-headers',
        width: 180,
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              // onContextMenu={handleContextMenu}
              onClick={() => handleSort('created_at')}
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
                onClear={() => handleClearColumnFilter('created_at')}
                inputRef={(el) => {
                  inputColRefs.current['created_at'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.created_at || '';
          const formattedDate = props.row.created_at
            ? new Date(props.row.created_at).toLocaleString('id-ID', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })
            : '';
          return (
            <div className="m-0 flex h-full w-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.created_at?.toString(),
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      },

      {
        key: 'updated_at',
        name: 'UPDATED AT',
        resizable: true,
        draggable: true,
        headerCellClass: 'column-headers',
        width: 180,
        renderHeaderCell: () => (
          <div className="flex h-full cursor-pointer flex-col items-center gap-1">
            <div
              className="headers-cell h-[50%]"
              // onContextMenu={handleContextMenu}
              onClick={() => handleSort('updated_at')}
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
                onClear={() => handleClearColumnFilter('updated_at')}
                inputRef={(el) => {
                  inputColRefs.current['updated_at'] = el;
                }}
              />
            </div>
          </div>
        ),
        renderCell: (props: any) => {
          const columnFilter = filters.filters.updated_at || '';
          const formattedDate = props.row.updated_at
            ? new Date(props.row.updated_at).toLocaleString('id-ID', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })
            : '';
          return (
            <div className="m-0 flex h-full w-full cursor-pointer items-center p-0 text-sm">
              {highlightText(
                props.row.updated_at?.toString(),
                filters.search,
                columnFilter
              )}
            </div>
          );
        }
      }
    ];
  }, [filters]);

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
              value={inputValue}
              onChange={(e) => {
                handleInputChange(e);
              }}
              className="m-2 h-[28px] w-[200px] rounded-sm"
              placeholder="Type to search..."
            />
            {(filters.search !== '' || inputValue !== '') && (
              <Button
                type="button"
                variant="ghost"
                className="text-primary-text absolute right-2 hover:bg-transparent"
                onClick={handleClearInput}
              >
                <FaTimes width={15} height={15} className="text-gray-500" />
              </Button>
            )}
          </div>
        </div>

        {/* --- DATA GRID --- */}
        <DataGrid
          columns={columns}
          rows={rows}
          rowHeight={30}
          headerRowHeight={70}
          className={'rdg-light fill-grid h-[450px]'}
          onScroll={handleScroll}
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

        {isFetchingNextPage && (
          <div className="flex w-full items-center justify-center border-t border-border bg-gray-50/50 py-2">
            <div className="flex items-center gap-2 text-blue-500">
              <ImSpinner2 className="animate-spin text-lg" />
              <span className="text-xs font-medium italic">Memuat baris selanjutnya...</span>
            </div>
          </div>
        )}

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

export default GridKegiatan;