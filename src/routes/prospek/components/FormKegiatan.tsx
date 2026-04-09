import { createFileRoute } from '@tanstack/react-router'
import GridKegiatan from './-GridKegiatan'
import FilterGrid from './-FilterGrid'
import PageContainer from 'src/components/layout/page-container'
import { Tabs, TabsContent } from 'src/components/ui/tabs'

// components/forms/FormKegiatan.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle
} from '@/components/ui/dialog';
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage
// } from 'src/components/ui/form';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
// import { api } from '@/lib/utils/AxiosInstance';
import LookUp from '@/components/custom-ui/LookUp';
// import { RootState } from '@/lib/store/store';
// import { useSelector } from 'react-redux';
import { FaSave } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import InputIcon from '@/components/custom-ui/InputIcon';
import InputDatePicker from '@/components/custom-ui/InputDatePicker';
import { getOngkosHargaFn } from 'lib/apis/hitungmodal.api';
import { formatCurrency } from 'lib/utils';
import InputCurrency from '@/components/custom-ui/InputCurrency';
import ImageDropzoneArray from '@/components/ui/dropzone-insidearray';
import LookUpModal from '@/components/custom-ui/LookUpModal';
import { Label } from '@/components/ui/label'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface FieldLengthDetails {
  column: string;
  length: number;
}

interface FieldLengths {
  data: {
    [key: string]: FieldLengthDetails;
  };
}

const FormKegiatan = ({
  popOver,
  setPopOver,
  forms,
  mode,
  handleClose,
  onSubmit,
}: any) => {
  const [submitClick, setSubmitClick] = useState(false);
  const [statusmobile, setStatusMobile] = useState<string>('');
  const [statuskendalakunjungan, setStatusKendalaKunjungan] = useState<boolean>(false);
  const [statustujuanvisitlainnya, setStatusTujuanVisitLainnya] = useState<boolean>(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  // const openName = useSelector((state: RootState) => state.lookup.openName);
  // const selectLookup = useSelector(
  //   (state: RootState) => state.selectLookup.selectLookup
  // );

  const [dataMaxLength, setDataMaxLength] = useState<{ [key: string]: number }>(
    {}
  );

  // LookUp props for Status Aktif
  const lookUpPropsStatusAktif = [
    {
      columns: [{ key: 'text', name: 'NAMA' }],
      labelLookup: 'STATUS AKTIF LOOKUP',
      selectedRequired: false,
      label: 'STATUS AKTIF',
      singleColumn: true,
      pageSize: 20,
      showOnButton: true,
      postData: 'text'
    }
  ];

  // LookUp props for Jenis Shipper
  const lookUpPropsJenisShipper = [
    {
      columns: [{ key: 'text', name: 'NAMA' }],
      labelLookup: 'JENIS SHIPPER LOOKUP',
      selectedRequired: false,
      label: 'JENIS SHIPPER',
      singleColumn: true,
      pageSize: 20,
      showOnButton: true,
      postData: 'text'
    }
  ];

  // useEffect(() => {
  //   if (popOver) {
  //     // Fetch field lengths for 'inisial' table
  //     fetchFieldLengths('inisial'); // Changed table name to 'inisial'
  //   }
  // }, [popOver]);

  // useEffect(() => {
  //   const handleKeyDown = (event: KeyboardEvent) => {
  //     if (openName) {
  //       return;
  //     }

  //     const form = formRef.current;
  //     if (!form) return;

  //     const inputs = Array.from(
  //       form.querySelectorAll(
  //         'input:not([type="hidden"]), select, textarea, button:not([type="submit"])'
  //       )
  //     ).filter(
  //       (element) =>
  //         element.id !== 'image-dropzone' &&
  //         element.tagName !== 'BUTTON' &&
  //         !element.hasAttribute('readonly') &&
  //         !element.hasAttribute('disabled')
  //     ) as HTMLElement[];

  //     const focusedElement = document.activeElement as HTMLElement;

  //     const isImageDropzone =
  //       document.querySelector('input#image-dropzone') === focusedElement;
  //     const isFileInput =
  //       document.querySelector('input#file-input') === focusedElement;

  //     if (isImageDropzone || isFileInput) return;

  //     let nextElement: HTMLElement | null = null;

  //     if (event.key === 'ArrowDown' || event.key === 'Tab') {
  //       nextElement = getNextFocusableElement(inputs, focusedElement, 'down');
  //       if (event.key === 'Tab') {
  //         event.preventDefault();
  //       }
  //     } else if (
  //       event.key === 'ArrowUp' ||
  //       (event.shiftKey && event.key === 'Tab')
  //     ) {
  //       nextElement = getNextFocusableElement(inputs, focusedElement, 'up');
  //       if (event.shiftKey && event.key === 'Tab') {
  //         event.preventDefault();
  //       }
  //     }

  //     if (nextElement) {
  //       nextElement.focus();
  //     }
  //   };

  //   const getNextFocusableElement = (
  //     inputs: HTMLElement[],
  //     currentElement: HTMLElement,
  //     direction: 'up' | 'down'
  //   ): HTMLElement | null => {
  //     const index = Array.from(inputs).indexOf(currentElement as any);

  //     if (direction === 'down') {
  //       if (index === inputs.length - 1) {
  //         return null;
  //       }
  //       return inputs[index + 1];
  //     } else {
  //       if (index === 0) {
  //         return null;
  //       }
  //       return inputs[index - 1];
  //     }
  //   };

  //   document.addEventListener('keydown', handleKeyDown);
  //   return () => {
  //     document.removeEventListener('keydown', handleKeyDown);
  //   };
  // }, [openName]);

  // const fetchFieldLengths = async (mytable: any) => {
  //   try {
  //     const formData = new FormData();
  //     formData.append('table', mytable);

  //     const response = await api.post<{ data: FieldLengths }>(
  //       '/api/fieldlength',
  //       formData
  //     );

  //     if (response.status !== 200) {
  //       throw new Error('Network response was not ok');
  //     }

  //     const result = response.data.data;

  //     const maxLengthMap: { [key: string]: number } = {};
  //     Object.entries(result).forEach(([key, value]) => {
  //       maxLengthMap[key] = value.length;
  //     });

  //     setDataMaxLength(maxLengthMap);

  //     Object.entries(result).forEach(([key, value]) => {
  //       if (
  //         typeof key === 'string' &&
  //         value !== null &&
  //         value.length !== undefined
  //       ) {
  //         const field = document.querySelector(
  //           `input[name=${value.column}]`
  //         ) as HTMLInputElement | null;

  //         if (field) {
  //           field.setAttribute('maxlength', value.length.toString());
  //         }
  //       }
  //     });
  //   } catch (error) {
  //     console.error('Failed to fetch field lengths:', error);
  //   }
  // };

  // console.log(forms.getValues('lampiran'));

  return (
    <Dialog open={popOver} onOpenChange={setPopOver}>
      <DialogTitle hidden={true}>Muatan Form</DialogTitle>
      <DialogContent className="flex h-full min-w-full flex-col overflow-hidden border border-border bg-background">
        <div className="flex items-center justify-between bg-background-form-header px-2 py-2">
          <h2 className="text-sm font-semibold">KEGIATAN FORM</h2>
          <div
            className="cursor-pointer rounded-md border border-zinc-200 bg-red-500 p-0 hover:bg-red-400"
            onClick={handleClose}
          >
            <IoMdClose className="h-5 w-5 font-bold text-white" />
          </div>
        </div>
        <div className="h-full flex-1 overflow-y-auto bg-background-card pl-1 pr-2">
          <div className="h-full bg-background-card px-5 py-3">
            <form
              ref={formRef}
              // onSubmit={onSubmit}
              onSubmit={(e) => {
                e.preventDefault();
                forms.handleSubmit();
              }}
              className="flex h-full flex-col gap-6"
            >
              <div className="h-full flex-grow">
                <div className="mb-4 grid grid-cols-1 gap-2 gap-y-4">
                  <FieldGroup>
                    {/* TGL BUKTI */}
                    {/* <forms.Field
                      name="tgl"
                      // validators={{
                      //   onChange: ({ value }) =>
                      //     value < 13 ? 'You must be 13 to make an account' : undefined,
                      // }}
                      children={(field: any) => {
                        const isInvalid = !field.state.meta.isValid

                        return (
                          <Field data-invalid={isInvalid} className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={field.name} className='font-semibold lg:w-[15%]'>TANGGAL</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <InputDatePicker
                                value={field.state.value}
                                onChange={field.onChange}
                                showCalendar
                                onSelect={(date) => forms.setValue('tgl', date)}
                              />
                            </div>
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                      )}}
                    /> */}
                    
                    {/* SHIPPER PROSPEK */}
                    {/* <forms.Field
                      name="shipper"
                      children = {(field: any) => (
                        <div className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                          <div className="w-full lg:w-[15%]">
                            <Label htmlFor={field.name} className='font-semibold'>SHIPPER</Label>
                          </div>
                          <div className="flex flex-col lg:w-[85%]">
                            <LookUp
                              columns={[
                                {
                                  key: 'namashipper',
                                  name: 'NAMA SHIPPER',
                                  width: 250
                                },
                                { key: 'alamat', name: 'ALAMAT', width: 500 }
                              ]}
                              labelLookup="SHIPPER PROSPEK LOOKUP"
                              selectedRequired={false}
                              endpoint="prospek"
                              label="SHIPPER PROSPEK"
                              singleColumn={false}
                              pageSize={20}
                              showOnButton={true}
                              dataToPost="id"
                              name="prospek_id"
                              forms={forms}
                              onSelectRow={(val) => {
                                let date = new Date();
                                let times = date
                                  .toLocaleString('id', {
                                    timeStyle: 'medium'
                                  })
                                  .split('.');
                                forms.setValue('alamatkunjungan', val.alamat);
                                forms.setValue(
                                  'jamkunjungan',
                                  times[0] + ':' + times[1]
                                );
                                forms.setValue('prospeknama', val.namashipper);
                              }}
                              onClear={() => {
                                forms.setValue('alamatkunjungan', '');
                                forms.setValue('jamkunjungan', '--:--');
                                forms.setValue('prospeknama', '');
                              }}
                              postData="namashipper"
                              disabled={false}
                              lookupValue={(id) => {
                                forms.setValue('prospek_id', Number(id));
                              }}
                              inputLookupValue={forms.getValues('prospek_id')}
                              lookupNama={forms.getValues('prospeknama')}
                            />
                          </div>
                        </div>
                      )}
                    /> */}

                    {/* TAHAPAN */}
                    {/* <div className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                      <div className="w-full lg:w-[15%]">
                        <FormLabel required={true} className="font-semibold">
                          TAHAPAN
                        </FormLabel>
                      </div>
                      <div className="flex flex-col lg:w-[85%]">
                        <LookUp
                          columns={[
                            {
                              key: 'nama_tahapan',
                              name: 'NAMA TAHAPAN',
                              width: 150
                            },
                            { key: 'kode', name: 'KODE TAHAPAN', width: 200 },
                            {
                              key: 'keterangan',
                              name: 'KETERANGAN',
                              width: 500
                            }
                          ]}
                          labelLookup="TAHAPAN LOOKUP"
                          selectedRequired={false}
                          endpoint="tahapandetail/get"
                          filterby={{
                            flag: "LOOKUP KEGIATAN"
                          }}
                          label="TAHAPAN"
                          dataSortBy="nama_tahapan"
                          dataSortDirection="desc"
                          singleColumn={false}
                          pageSize={20}
                          dataToPost="id"
                          showOnButton={true}
                          name="bagiandetail_id"
                          forms={forms}
                          onSelectRow={(val) => {
                            console.log('Val Nya', val);
                            forms.setValue('statusmobile', val.statusmobile);
                            setStatusMobile(val.statusmobile);
                            forms.setValue('bagiandetailnama', val.kode);
                          }}
                          onClear={() => {
                            forms.setValue('statusmobile', '');
                            setStatusMobile('');
                            forms.setValue('bagiandetailnama', '');
                          }}
                          postData="kode"
                          lookupValue={(id) =>
                            forms.setValue('bagiandetail_id', Number(id))
                          }
                          inputLookupValue={forms.getValues('bagiandetail_id')}
                          lookupNama={forms.getValues('bagiandetailnama')}
                        />
                        <FormMessage />
                      </div>
                    </div> */}

                    <forms.Field
                      name="namashipper"
                      validators={{
                      onChange: ({ value }: any) =>
                        value ? (value.length < 8 ? 'Minimal nama shipper 8 character' : undefined) : 'NAMA SHIPPER WAJIB DIISI',
                      }}
                      children={({ state, handleChange }: any) => {
                        const isInvalid = !state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid} className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>NAMA SHIPPER</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Input
                                {...state}
                                aria-invalid={isInvalid}
                                value={state.value || ''}
                                onChange={(e) => handleChange(e.target.value)}
                                type="text"
                                readOnly={mode == 'delete' || mode == 'view'}
                                maxLength={dataMaxLength.alamat}
                              />
                              {!state.meta.isValid && (
                                <em>{state.meta.errors.join(',')}</em>
                              )}
                            </div>
                            {isInvalid && <FieldError errors={state.meta.errors} />}
                          </Field>
                      )}}
                    />

                    <forms.Field
                      name="isdorman"
                      children={({ state, handleChange }: any) => {
                        const isInvalid = !state.meta.isValid
                        
                        return (
                          <Field data-invalid={isInvalid} className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>IS DORMAN</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Select
                                name={state.name}
                                value={state.value}
                                onValueChange={handleChange}
                              >
                                <SelectTrigger
                                  id="form-tanstack-select-language"
                                  aria-invalid={isInvalid}
                                  className="min-w-[120px]"
                                >
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent position="item-aligned">
                                  <SelectItem value="auto">Ya</SelectItem>
                                  <SelectItem value="en">Tidak</SelectItem>
                                </SelectContent>
                              </Select>
                              {!state.meta.isValid && (
                                <em>{state.meta.errors.join(',')}</em>
                              )}
                            </div>
                            {isInvalid && <FieldError errors={state.meta.errors} />}
                          </Field>
                      )}}
                    />

                    <forms.Field
                      name="alamatkunjungan"
                      validators={{
                      onChange: ({ value }: any) => 
                        value ? (value.length >= 20 ? 'Alamat maximal 20 character' : undefined) : 'ALAMAT WAJIB DIISI'
                      }}
                      children={({ state, handleChange }: any) => {
                        console.log('state', state, 'handleChange', handleChange);
                        
                        const isInvalid = !state.meta.isValid
                        
                        return (
                          <Field data-invalid={isInvalid} className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>ALAMAT</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Input
                                {...state}
                                aria-invalid={isInvalid}
                                value={state.value || ''}
                                onChange={(e) => handleChange(e.target.value)}
                                type="text"
                                readOnly={mode == 'delete' || mode == 'view'}
                                maxLength={dataMaxLength.alamat}
                              />
                              {!state.meta.isValid && (
                                <em>{state.meta.errors.join(',')}</em>
                              )}
                            </div>
                            {isInvalid && <FieldError errors={state.meta.errors} />}
                          </Field>
                      )}}
                    />

                    {/* JAM */}
                    {/* <FormField
                      name="jamkunjungan"
                      control={forms.control}
                      render={({ field }) => (
                        <FormItem className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                          <FormLabel
                            required={true}
                            className="font-semibold lg:w-[10%]"
                          >
                            JAM
                          </FormLabel>
                          <div className="flex flex-col lg:w-[85%]">
                            <FormControl>
                              <Input
                                type="text"
                                {...field}
                                value={field.value}
                                readOnly={
                                  mode == 'delete' ||
                                  mode == 'view' ||
                                  mode == 'edit' ||
                                  mode == 'add'
                                }
                                placeholder="--:--"
                                className="rounded border p-2"
                                maxLength={5}
                              />
                            </FormControl>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    /> */}

                    {/* TAHAPAN */}
                    {/* {forms.getValues('bagiandetailnama') == 'penawaran' ? (
                      <div className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                        <div className="w-full lg:w-[15%]">
                          <FormLabel required={true} className="font-semibold">
                            NO BUKTI PENAWARAN HARGA
                          </FormLabel>
                        </div>
                        <div className="flex flex-col lg:w-[85%]">
                          <LookUpModal
                            columns={[
                              { key: 'nobukti', name: 'NO BUKTI', width: 250 },
                              {
                                key: 'jenisorderan',
                                name: 'JENIS ORDERAN',
                                width: 200
                              },
                              {
                                key: 'comodity',
                                name: 'COMODITY',
                                width: 300
                              },
                              {
                                key: 'pembayarannama',
                                name: 'PEMBAYARAN',
                                width: 200
                              }
                            ]}
                            labelLookup="NOBUKTI PENAWARANHARGA LOOKUP"
                            selectedRequired={false}
                            endpoint="penawaranharga"
                            label="PENAWARAN HARGA NOBUKTI"
                            singleColumn={false}
                            pageSize={20}
                            showOnButton={true}
                            dataToPost="id"
                            filterby={{
                              shipperId: forms.getValues('prospek_id')
                            }}
                            dateFromParam="tgldari"
                            dateToParam="tglsampai"
                            postData="nobukti"
                            disabled={mode == 'delete' || mode == 'view'}
                            // name="penawaranharga_nobukti"
                            // forms={forms}
                            onSelectRow={(val) => {
                              forms.setValue(
                                'penawaranharga_nobukti',
                                val.nobukti
                              );
                            }}
                            onClear={() => {
                              forms.setValue('penawaranharga_nobukti', '');
                            }}
                            // inputLookupValue={forms.getValues('pembayaran_id')}
                            lookupNama={forms.getValues(
                              'penawaranharga_nobukti'
                            )}
                          />
                          <FormMessage />
                        </div>
                      </div>
                    ) : null} */}

                    {/* Tujuan Visit */}
                    {/* {forms.getValues('bagiandetailnama') == 'kunjungan' ? (
                      <div className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                        <div className="w-full lg:w-[15%]">
                          <FormLabel required={true} className="font-semibold">
                            Tujuan visit tadi apa?
                          </FormLabel>
                        </div>
                        <div className="flex flex-col lg:w-[85%]">
                          <LookUp
                            columns={[{ key: 'text', name: 'TUJUAN VISIT' }]}
                            labelLookup="TUJUAN VISIT LOOKUP"
                            selectedRequired={false}
                            endpoint="parameter?grp=tujuan+visit"
                            label="TUJUAN VISIT/KUNJUNGAN"
                            singleColumn={true}
                            pageSize={20}
                            showOnButton={true}
                            dataToPost="id"
                            postData="text"
                            disabled={mode == 'delete' || mode == 'view'}
                            name="tujuanvisit_id"
                            forms={forms}
                            onSelectRow={(val) => {
                              forms.setValue('tujuanvisit_id', Number(val.id));
                              if (val.text !== 'LAINNYA') {
                                forms.setValue('keterangan', val.text);
                              } else {
                                forms.setValue('keterangan', '');
                              }
                            }}
                            onClear={() => {
                              forms.setValue('tujuanvisit_id', null);
                            }}
                            lookupValue={(id) =>
                              forms.setValue('tujuanvisit_id', id)
                            }
                            inputLookupValue={forms.getValues('tujuanvisit_id')}
                            lookupNama={forms.getValues('tujuanvisitnama')}
                          />
                          <FormMessage />
                        </div>
                      </div>
                    ) : null} */}

                    {/* Status Tercapai */}
                    {/* {forms.getValues('bagiandetailnama') == 'kunjungan' ? (
                      <div className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                        <div className="w-full lg:w-[15%]">
                          <FormLabel required={true} className="font-semibold">
                            Apakah tercapai 100%?
                          </FormLabel>
                        </div>
                        <div className="flex flex-col lg:w-[85%]">
                          <LookUp
                            columns={[{ key: 'text', name: 'STATUS TERCAPAI' }]}
                            labelLookup="STATUS TERCAPAI LOOKUP"
                            selectedRequired={false}
                            endpoint="parameter?grp=status+benar"
                            label="STATUS TERCAPAI"
                            singleColumn={true}
                            pageSize={20}
                            showOnButton={true}
                            dataToPost="id"
                            postData="text"
                            name="statustercapai_id"
                            forms={forms}
                            disabled={mode == 'delete' || mode == 'view'}
                            onSelectRow={(val) => {
                              forms.setValue(
                                'statustercapai_id',
                                Number(val.id)
                              );
                              if (val.text === 'TIDAK') {
                                setStatusKendalaKunjungan(true);
                              } else {
                                setStatusKendalaKunjungan(false);
                              }
                            }}
                            onClear={() => {
                              forms.setValue('statustercapai_id', null);
                              setStatusKendalaKunjungan(false);
                            }}
                            lookupValue={(id) =>
                              forms.setValue('statustercapai_id', id)
                            }
                            inputLookupValue={forms.getValues(
                              'statustercapai_id'
                            )}
                            lookupNama={forms.getValues('statustercapainama')}
                          />
                          <FormMessage />
                        </div>
                      </div>
                    ) : null} */}

                    {/* Kendala Kunjungan */}
                    {/* {forms.getValues('bagiandetailnama') == 'kunjungan' &&
                    statuskendalakunjungan ? (
                      <FormField
                        name="kendalakunjungan"
                        control={forms.control}
                        render={({ field }) => (
                          <FormItem className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FormLabel
                              required={true}
                              className="font-semibold lg:w-[15%]"
                            >
                              Jika tidak, kendalanya apa.
                            </FormLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <FormControl>
                                <Input
                                  {...field}
                                  value={(field.value as string) ?? ''}
                                  type="text"
                                  readOnly={mode == 'delete' || mode == 'view'}
                                  maxLength={dataMaxLength.kendalakunjungan}
                                />
                              </FormControl>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    ) : null} */}

                    {/* Informasi Kunjungan */}
                    {/* {forms.getValues('bagiandetailnama') == 'kunjungan' ? (
                      <FormField
                        name="informasikunjungan"
                        control={forms.control}
                        render={({ field }) => (
                          <FormItem className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FormLabel
                              required={true}
                              className="font-semibold lg:w-[15%]"
                            >
                              Apa informasi baru yang kamu dapat dari
                              pelanggan?(kompetitor, situasi terkini, masalah,
                              lain lain)
                            </FormLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <FormControl>
                                <Input
                                  {...field}
                                  value={(field.value as string) ?? ''}
                                  type="text"
                                  readOnly={mode == 'delete' || mode == 'view'}
                                  maxLength={dataMaxLength.informasikunjungan}
                                />
                              </FormControl>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    ) : null} */}

                    {/* Angka dibahas */}
                    {/* {forms.getValues('bagiandetailnama') == 'kunjungan' ? (
                      <FormField
                        name="angkadibahas"
                        control={forms.control}
                        render={({ field }) => (
                          <FormItem className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FormLabel
                              required={true}
                              className="font-semibold lg:w-[15%]"
                            >
                              Apakah ada angka yang dibahas?(jumlah pengiriman,
                              harga, data lain)
                            </FormLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <FormControl>
                                <Input
                                  {...field}
                                  value={(field.value as string) ?? ''}
                                  type="text"
                                  readOnly={mode == 'delete' || mode == 'view'}
                                  maxLength={dataMaxLength.angkadibahas}
                                />
                              </FormControl>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    ) : null} */}

                    {/* KETERANGAN */}
                    {/* <FormField
                      name="keterangan"
                      control={forms.control}
                      render={({ field }) => (
                        <FormItem className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                          <FormLabel
                            required={true}
                            className="font-semibold lg:w-[15%]"
                          >
                            KETERANGAN
                          </FormLabel>
                          <div className="flex flex-col lg:w-[85%]">
                            <FormControl>
                              <Input
                                {...field}
                                value={(field.value as string) ?? ''}
                                type="text"
                                readOnly={mode == 'delete' || mode == 'view'}
                                maxLength={dataMaxLength.alamat}
                              />
                            </FormControl>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    /> */}

                    {/* UPLOAD LAMPIRAN */}
                    {/* <FormField
                      name="lampiran"
                      control={forms.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">
                            UPLOAD LAMPIRAN
                          </FormLabel>
                          <ImageDropzoneArray
                            flagcondition="KEGIATAN"
                            statusmobile={statusmobile}
                            {...field}
                            value={field.value}
                            disabled={mode == 'delete' || mode == 'view'}
                          />
                        </FormItem>
                      )}
                    /> */}
                  </FieldGroup>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="m-0 flex h-fit items-end gap-2 bg-background-form-footer px-3 py-2">
          <Button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              forms.handleSubmit();
            }}
            disabled={mode === 'view'}
            className="flex w-fit items-center gap-1 text-sm"
          >
            <FaSave />
            <p className="text-center">
              {mode === 'delete' ? 'DELETE' : 'SAVE'}
            </p>
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="flex w-fit items-center gap-1 bg-zinc-500 text-sm text-white hover:bg-zinc-400"
            onClick={handleClose}
          >
            <IoMdClose /> <p className="text-center text-white">Cancel</p>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FormKegiatan;