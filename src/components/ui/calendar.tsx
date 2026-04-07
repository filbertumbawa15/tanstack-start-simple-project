'use client';

import * as React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import { DayPicker, DropdownProps } from 'react-day-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './select';
import { ScrollArea } from './scroll-area';
import { SelectViewport } from '@radix-ui/react-select';
import { cn } from 'lib/utils';
import { buttonVariants } from './button';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  const parseDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day); // month is 0-indexed in JavaScript's Date object
  };

  const formatDateToLocal = (date: Date) => {
    const options = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    } as const;
    const [day, month, year] = date
      .toLocaleDateString('id-ID', options)
      .split('/');
    return `${year}-${month}-${day}`;
  };
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-sm font-medium',
        caption_dropdowns: 'flex justify-center gap-1',
        nav: 'space-x-1 flex items-center',
        nav_button: cn(
          buttonVariants({ variant: 'outline' }),
          'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100'
        ),
        nav_button_previous: 'absolute left-1',
        nav_button_next: 'absolute right-1',
        table: 'w-full border-collapse space-y-1',
        head_row: 'flex flex-row justify-between',
        head_cell:
          'text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]',
        row: 'flex w-full mt-2 gap-x-[1px] flex-row justify-between',
        cell: 'text-center text-sm p-0 bg-background-grid-header relative border border-border [&:has([aria-selected])]:bg-yellow-500 focus-within:relative focus-within:z-20',
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-7 w-8 p-0 font-normal aria-selected:opacity-100 hover:bg-blue-400 rounded-none font-bold text-sm hover:text-primary-text'
        ),
        day_selected:
          'bg-[#2694e8] text-white hover:bg-blue-400 focus:bg-blue-400 focus:text-white border-border border',
        day_today: 'h-7 w-8 bg-[#ffef8f] border border-[#f9dd34] text-black',
        day_outside: 'opacity-50',
        day_disabled: 'text-muted-foreground opacity-50',
        day_range_middle:
          'aria-selected:bg-accent aria-selected:text-accent-foreground',
        day_hidden: 'invisible',
        ...classNames
      }}
      components={{
        // 1. Perbaikan Dropdown (Menggunakan 'options' bawaan versi 9)
        Dropdown: ({ value, onChange, options }: DropdownProps) => {

          // Cari opsi yang saat ini sedang dipilih
          const selected = (options || []).find((opt) => String(opt.value) === String(value));

          const handleChange = (val: string) => {
            const changeEvent = {
              target: { value: val }
            } as React.ChangeEvent<HTMLSelectElement>;
            onChange?.(changeEvent);
          };

          return (
            <Select
              // Pastikan tidak memberikan undefined jika tidak perlu
              value={value !== undefined ? String(value) : undefined}
              onValueChange={handleChange}
            >
              <SelectTrigger className="pr-1.5 focus:ring-0">
                <SelectValue>{selected?.label}</SelectValue>
              </SelectTrigger>

              <SelectContent
                position="popper"
                className="border-zinc-300 bg-background"
              >
                <ScrollArea
                  className={'[&>[data-radix-scroll-area-viewport]]:max-h-[200px]'}
                >
                  {(options || []).map((option, idx) => {
                    // Amankan value agar tidak kosong (menghindari crash Radix)
                    const itemValue = option.value !== undefined && String(option.value) !== ''
                      ? String(option.value)
                      : `fallback-${idx}`;

                    return (
                      <SelectItem
                        className="cursor-pointer hover:bg-zinc-200"
                        key={`${itemValue}-${idx}`}
                        value={itemValue}
                      >
                        {option.label}
                      </SelectItem>
                    );
                  })}
                </ScrollArea>
              </SelectContent>
            </Select>
          );
        },

        // 2. Perbaikan Ikon Panah (Versi 9 menggunakan komponen 'Chevron')
        Chevron: (props) => {
          if (props.orientation === 'left') {
            return <ChevronLeftIcon className="text-primary-text h-4 w-4" {...props} />;
          }
          return <ChevronRightIcon className="text-primary-text h-4 w-4" {...props} />;
        }
      }}
      modifiers={{
        sunday: { dayOfWeek: [0] },
        saturday: { dayOfWeek: [6] }
      }}
      modifiersClassNames={{
        holiday: 'text-red-500',
        sunday: 'text-red-500',
        saturday: 'text-green-500'
      }}
      {...props}
    />
  );
}
Calendar.displayName = 'Calendar';

export { Calendar };
