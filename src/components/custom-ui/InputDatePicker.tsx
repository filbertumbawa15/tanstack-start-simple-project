'use client';
import React, { useState, useEffect } from 'react';
import InputMask from '@mona-health/react-input-mask';
import { FaCalendarAlt } from 'react-icons/fa';
import { parse } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { formatDateCalendar, isLeapYear } from 'lib/utils';

// Tetap import Calendar seperti biasa (TIDAK ADA LAZY, TIDAK ADA SUSPENSE)
import { Calendar } from '../ui/calendar';

export interface DateInputProps
  extends Omit<
    React.ComponentProps<typeof InputMask>,
    | 'beforeMaskedStateChange'
    | 'mask'
    | 'alwaysShowMask'
    | 'maskPlaceholder'
    | 'placeholder'
    | 'value'
    | 'onChange'
  > {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showCalendar?: boolean;
  onSelect?: (date: Date) => void;
  fromYear?: number;
  toYear?: number;
  className?: string;
  disabled?: boolean;
  readOnly?: any;
}

const InputDatePicker: React.FC<DateInputProps> = ({
  value = '',
  onChange,
  showCalendar = false,
  onSelect,
  fromYear = 1960,
  toYear = 2030,
  className = '',
  disabled = false,
  readOnly = false,
  ...rest
}) => {
  const [open, setOpen] = useState(false);

  // 1. STATE SEDERHANA UNTUK MENCEGAH SSR RENDERING PADA KALENDER
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const dateMask = [
    /[0-3]/, /\d/, '-', /[0-1]/, /\d/, '-', /\d/, /\d/, /\d/, /\d/
  ];

  return (
    <div
      className={`relative flex flex-row items-center rounded-sm border border-input-border focus-within:border-input-border-focus ${className}`}
    >
      <InputMask
        mask={dateMask}
        {...rest}
        className={`h-9 w-full rounded-sm bg-background-input px-3 text-sm text-input-text focus:bg-background-input-focus focus:outline-none focus:ring-0 
          ${disabled
            ? 'cursor-not-allowed bg-background-input text-input-text-disabled'
            : ''
          }
        `}
        maskPlaceholder="DD-MM-YYYY"
        placeholder="DD-MM-YYYY"
        alwaysShowMask
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        beforeMaskedStateChange={({
          previousState,
          currentState,
          nextState
        }: any) => {
          const nextVal = nextState.value || '';
          const parts = nextVal.split('-');

          if (
            parts.length === 3 &&
            parts !== 'DD' &&
            parts !== 'MM' &&
            /^\d{2}$/.test(parts) &&
            /^\d{2}$/.test(parts)
          ) {
            const dayNum = Number(parts);
            const monthStr = parts;
            const yearNum = Number(parts);

            if (dayNum === 31) {
              const monthsWith31 = ['01', '03', '05', '07', '08', '10', '12'];
              if (!monthsWith31.includes(monthStr)) {
                return {
                  value: previousState.value,
                  selection: previousState.selection
                };
              }
            }
            if (parts.length === 2) {
              const [fc, sc] = monthStr.split('') as [string, string];
              if (fc === '1' && Number(sc) > 2) {
                return {
                  value: previousState.value,
                  selection: previousState.selection
                };
              }
              if (!['0', '1'].includes(fc)) {
                return {
                  value: previousState.value,
                  selection: previousState.selection
                };
              }
              if (fc === '0' && sc === '0') {
                return {
                  value: previousState.value,
                  selection: previousState.selection
                };
              }
            }
            if (
              parts === '29' &&
              parts === '02' &&
              /^\d{4}$/.test(parts)
            ) {
              if (!isLeapYear(yearNum)) {
                return {
                  value: previousState.value,
                  selection: previousState.selection
                };
              }
            }
          }
          return { value: nextState.value, selection: nextState.selection };
        }}
      />

      {showCalendar && (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              disabled={disabled}
              className={`flex h-9 w-9 items-center justify-center border 
                ${disabled
                  ? 'cursor-not-allowed bg-background-input-disabled text-input-text-disabled'
                  : 'text-primary-text hover:text-primary-text cursor-pointer border-input-border bg-background-grid-header hover:bg-background-input-focus'
                }`}
            >
              <FaCalendarAlt className="h-4 w-4 text-button-text" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            className="absolute right-4 w-auto max-w-xs border border-border bg-background-header"
            sideOffset={-1}
          >
            {/* 2. HANYA RENDER KALENDER JIKA SUDAH DI CLIENT */}
            {isClient ? (
              <Calendar
                mode="single"
                // captionLayout="dropdown-buttons"
                fromYear={fromYear}
                toYear={toYear}
                defaultMonth={
                  value && value !== 'DD-MM-YYYY'
                    ? parse(value, 'dd-MM-yyyy', new Date())
                    : new Date()
                }
                selected={
                  value ? parse(value, 'dd-MM-yyyy', new Date()) : undefined
                }
                onSelect={(date: any) => {
                  if (date) {
                    const formatted = formatDateCalendar(date);
                    onChange?.({ target: { value: formatted } } as any);
                    onSelect?.(formatted as unknown as Date);
                    setOpen(false);
                  }
                }}
              />
            ) : (
              // Kotak kosong sementara untuk mencegah UI lompat saat Popover dibuka terlalu cepat
              <div className="h-[300px] w-[250px] animate-pulse bg-gray-100 rounded-md"></div>
            )}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
};

export default InputDatePicker;