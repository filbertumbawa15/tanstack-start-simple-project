import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
import LookUp from '@/components/custom-ui/LookUp';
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


const FormCabang = ({
  popOver,
  setPopOver,
  forms,
  mode,
  handleClose,
  // onSubmit,
  isLoadingCreate,
  isLoadingDelete,
  isLoadingUpdate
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


  return (
    <Dialog open={popOver} onOpenChange={setPopOver}>
      <DialogTitle hidden={true}>Muatan Form</DialogTitle>
      <DialogContent className="flex h-full min-w-full flex-col overflow-hidden border border-border bg-background">
        <div className="flex items-center justify-between bg-background-form-header px-2 py-2">
          {/* <h2 className="text-sm font-semibold">KEGIATAN FORM</h2> */}
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            {mode === 'add'
              ? 'Add Kegiatan'
              : mode === 'edit'
              ? 'Edit Kegiatan'
              : mode === 'delete'
              ? 'Delete Kegiatan'
              : 'View Kegiatan'}
          </h2>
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
              // onSubmit={(e) => {
              //   e.preventDefault();
              //   forms.handleSubmit();
              // }}
              className="flex h-full flex-col gap-6"
            >
              <div className="h-full flex-grow">
                <div className="mb-4 grid grid-cols-1 gap-2 gap-y-4">
                  <FieldGroup>
                    
                    <forms.Field
                      name="kodecabang"
                      validators={{
                      onChange: ({ value }: any) =>
                        value ? (value.length < 3 ? 'kode cabang min 3 character' : undefined) : 'KODE CABANG WAJIB DIISI',
                      }}
                      children={({ state, handleChange }: any) => {
                        const errors = state.meta.errors
                        const isInvalid = !state.meta.isValid
                        
                        // const error = state.meta.touchedErrors?.[0] ?? state.meta.errors?.[0]; // 🔥 fallback
                        // const isInvalid = !!error;

                        // // Ambil semua error yang ada
                        // const fieldErrors = state.meta.errors;
                        // // Valid jika tidak ada error ATAU belum disentuh (tergantung UX yang kamu mau)
                        // const hasError = state.meta.isTouched && fieldErrors.length > 0;

                        // console.log('state', state.meta, 'handleChange', handleChange, 'errors', errors[0]);
                        
                        return (
                          <Field 
                          // data-invalid={isInvalid} 
                          className="flex w-full flex-col justify-between lg:flex-row lg:items-center"
                          >
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>KODE CABANG</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Input
                                // aria-invalid={isInvalid}
                                value={state.value || ''}
                                onChange={(e) => handleChange(e.target.value)}
                                // onBlur={handleBlur}
                                type="text"
                                readOnly={mode == 'delete' || mode == 'view'}
                                maxLength={dataMaxLength.alamat}
                              />
                              {!state.meta.isValid && (
                                <em>{state.meta.errors.join(',')}</em>
                              )}
                              {/* {isInvalid && <FieldError errors={[error]} />} */}
                              {/* {hasError && <FieldError errors={fieldErrors} />} */}
                            </div>
                          </Field>
                      )}}
                    />

                    <forms.Field
                      name="namacabang"
                      validators={{
                      onChange: ({ value }: any) =>
                        value ? (value.length < 3 ? 'nama cabang min 3 character' : undefined) : 'NAMA CABANG WAJIB DIISI',
                      }}
                      children={({ state, handleChange }: any) => {
                        const isInvalid = !state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid} className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>NAMA CABANG</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Input
                                value={state.value || ''}
                                onChange={(e) => handleChange(e.target.value)}
                                type="text"
                                readOnly={mode == 'delete' || mode == 'view'}
                              />
                              {!state.meta.isValid && (
                                <em>{state.meta.errors.join(',')}</em>
                              )}
                            </div>
                          </Field>
                      )}}
                    />

                    <forms.Field
                      name="statusaktif"
                      validators={{
                      onChange: ({ value }: any) =>
                        value ? (value > 2 ? 'status aktif must be aktif or non aktif' : undefined) : 'STATUS AKTIF WAJIB DIISI',
                      }}
                      children={({ state, handleChange }: any) => {
                        const isInvalid = !state.meta.isValid
                        
                        return (
                          <Field data-invalid={isInvalid} className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>STATUS AKTIF</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Select
                                name={state.name}
                                value={state.value ? String(state.value) : undefined}
                                onValueChange={(val) => handleChange(Number(val))}
                                defaultValue={'AKTIF'}
                              >
                                <SelectTrigger
                                  id="form-tanstack-select-language"
                                  aria-invalid={isInvalid}
                                  className="min-w-[120px]"
                                >
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent position="popper">
                                  <SelectItem value="1">AKTIF</SelectItem>
                                  <SelectItem value="2">NON AKTIF</SelectItem>
                                </SelectContent>
                              </Select>
                              {!state.meta.isValid && (
                                <em>{state.meta.errors.join(',')}</em>
                              )}
                            </div>
                          </Field>
                      )}}
                    />

                    <forms.Field
                      name="keterangan"
                      children={({ state, handleChange }: any) => {
                        
                        return (
                          <Field className="flex w-full flex-col justify-between lg:flex-row lg:items-center">
                            <FieldLabel htmlFor={state.name} className='font-semibold lg:w-[15%]'>KETERANGAN</FieldLabel>
                            <div className="flex flex-col lg:w-[85%]">
                              <Input
                                value={state.value || ''}
                                onChange={(e) => handleChange(e.target.value)}
                                type="text"
                                readOnly={mode == 'delete' || mode == 'view'}
                              />
                            </div>
                          </Field>
                      )}}
                    />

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
            loading={isLoadingCreate || isLoadingUpdate || isLoadingDelete}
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

export default FormCabang;