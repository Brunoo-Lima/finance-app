import { parseAsString, useQueryState } from 'nuqs';
import { parse, isValid } from 'date-fns';

const DATE_FORMAT = 'yyyy-MM-dd';
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const parseDateParam = (value: string | null): Date | null => {
  if (!value || !DATE_RE.test(value)) return null;
  const d = parse(value, DATE_FORMAT, new Date());
  return isValid(d) ? d : null;
};

export const usePeriodFilter = () => {
  const [from] = useQueryState('from', parseAsString);
  const [to] = useQueryState('to', parseAsString);

  const validFrom = parseDateParam(from);
  const now = new Date();

  return {
    from: validFrom ? from : null, // string yyyy-MM-dd p/ a API
    to: validFrom ? to : null,
    filterMode: validFrom ? ('month' as const) : ('general' as const),
    selectedMonth: validFrom?.getMonth() ?? now.getMonth(),
    selectedYear: validFrom?.getFullYear() ?? now.getFullYear(),
  };
};
