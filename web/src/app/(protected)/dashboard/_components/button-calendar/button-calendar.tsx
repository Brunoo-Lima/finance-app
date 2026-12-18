'use client';

import { CalendarIcon } from 'lucide-react';
import { parseAsString, useQueryState } from 'nuqs';
import { Button } from '@/components/ui/button/button';

import s from './_button-calendar.module.scss';
import { RefObject, useRef, useState } from 'react';
import { startOfMonth, endOfMonth, format } from 'date-fns';
import { MONTHS, YEARS } from './_constants';
import { usePeriodFilter } from '@/hooks/use-period-filter';
import { useOutside } from '@/hooks/use-outside';

const DATE_FORMAT = 'yyyy-MM-dd';

const urlOptions = parseAsString.withOptions({
  scroll: false,
  shallow: false,
});

export const ButtonCalendar = () => {
  const [, setFrom] = useQueryState('from', urlOptions);
  const [, setTo] = useQueryState('to', urlOptions);
  const [isExpanded, setIsExpanded] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  useOutside(calendarRef as RefObject<HTMLElement>, () => setIsExpanded(false));

  const { filterMode, selectedMonth, selectedYear } = usePeriodFilter();

  const apply = (month: number, year: number) => {
    const ref = new Date(year, month, 1);
    setFrom(format(startOfMonth(ref), DATE_FORMAT));
    setTo(format(endOfMonth(ref), DATE_FORMAT));
  };

  const handleGeneralMode = () => {
    setFrom(null);
    setTo(null);
    setIsExpanded(false);
  };

  const handleMonthMode = () => apply(selectedMonth, selectedYear);
  const handleMonthChange = (month: number) => apply(month, selectedYear);
  const handleYearChange = (year: number) => apply(selectedMonth, year);

  const label =
    filterMode === 'general'
      ? 'Geral'
      : `${MONTHS[selectedMonth].label} / ${selectedYear}`;

  return (
    <div className={s.button__container}>
      <Button
        variant="ghost"
        className={s.button}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <CalendarIcon />
        <p>{label}</p>
      </Button>

      {isExpanded && (
        <div className={s.calendar__container} ref={calendarRef}>
          <div className={s.mode__toggle}>
            <button
              className={`${s.mode__btn} ${filterMode === 'general' ? s.mode__btn_active : ''}`}
              onClick={handleGeneralMode}
            >
              Geral
            </button>
            <button
              className={`${s.mode__btn} ${filterMode === 'month' ? s.mode__btn_active : ''}`}
              onClick={handleMonthMode}
            >
              Por mês
            </button>
          </div>

          {filterMode === 'month' && (
            <div className={s.month__container}>
              <select
                value={selectedMonth}
                onChange={(e) => handleMonthChange(Number(e.target.value))}
                className={s.select__custom}
              >
                {MONTHS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>

              <select
                value={selectedYear}
                onChange={(e) => handleYearChange(Number(e.target.value))}
                className={s.select__custom}
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
