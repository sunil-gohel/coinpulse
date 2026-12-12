import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';

// Tailwind needs full class names, so map each breakpoint to literal classes.
const HIDE_BELOW = { md: 'hidden md:table-cell', lg: 'hidden lg:table-cell', xl: 'hidden xl:table-cell' };
// D3: Compact fits ~1.6× more rows on screen. Icon buttons inside rows shrink with
// `group-data-[density=compact]/table:` (still ≥ 24px, WCAG 2.5.8).
const CELL_PADDING = { comfortable: 'py-3', compact: 'py-1' };
const HEADER_PADDING = { comfortable: 'py-3', compact: 'py-2' };

function compare(a, b) {
  if (a == null) return 1; // empty values always go last
  if (b == null) return -1;
  return typeof a === 'string' ? a.localeCompare(b) : a - b;
}

function SortIcon({ direction }) {
  const Icon = direction === 'asc' ? ArrowUp : direction === 'desc' ? ArrowDown : ArrowUpDown;
  return <Icon className={cn('size-3.5', !direction && 'opacity-50')} aria-hidden="true" />;
}

/**
 * DESIGN.md §5: sticky header, sortable columns, right-aligned numbers, surface-2 row hover.
 * Below 640px a table does not fit, so rows render as cards via `renderMobileCard` (DESIGN.md §4).
 *
 * columns: [{ key, header, cell(row), sortValue?(row), align?: 'right', hideBelow?: 'md' | 'lg' | 'xl', className? }]
 * `className` goes on the column's header and body cells (e.g. tighter padding for an icon column).
 * A column is sortable when it has `sortValue`. `density`: 'comfortable' (default) | 'compact'.
 * `onRowClick(row)` makes the whole row clickable for mouse users. Keyboard users still need a real
 * link or button inside the row; clicks on those are left alone so they do not fire twice.
 */
export function DataTable({
  columns,
  rows,
  getRowKey,
  renderMobileCard,
  defaultSort,
  caption,
  onRowClick,
  density = 'comfortable',
}) {
  const [sort, setSort] = useState(defaultSort ?? null);
  const isTable = useMediaQuery('(min-width: 640px)');

  const sortedRows = useMemo(() => {
    const column = columns.find((c) => c.key === sort?.key);
    if (!column?.sortValue) return rows;
    const sign = sort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => sign * compare(column.sortValue(a), column.sortValue(b)));
  }, [rows, columns, sort]);

  const toggleSort = (key) =>
    setSort((current) =>
      current?.key === key
        ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'desc' },
    );

  if (!isTable) {
    return (
      <ul className="space-y-2" aria-label={caption}>
        {sortedRows.map((row) => (
          <li key={getRowKey(row)}>{renderMobileCard(row)}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className="rounded-xl bg-surface">
      <table data-density={density} className="group/table w-full text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column) => {
              const direction = sort?.key === column.key ? sort.direction : null;
              const alignRight = column.align === 'right';
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={direction ? (direction === 'asc' ? 'ascending' : 'descending') : undefined}
                  // top-16 clears the sticky tablet top nav; on desktop the sidebar is beside the table.
                  className={cn(
                    'sticky top-16 z-10 border-b border-border bg-surface px-4 text-xs font-medium text-text-muted first:rounded-tl-xl last:rounded-tr-xl lg:top-0',
                    HEADER_PADDING[density],
                    alignRight ? 'text-right' : 'text-left',
                    HIDE_BELOW[column.hideBelow],
                    column.className,
                  )}
                >
                  {column.sortValue ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className={cn(
                        'inline-flex min-h-6 items-center gap-1 rounded hover:text-text',
                        alignRight && 'flex-row-reverse',
                      )}
                    >
                      {column.header}
                      <SortIcon direction={direction} />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <tr
              key={getRowKey(row)}
              onClick={onRowClick && ((event) => !event.target.closest('a, button') && onRowClick(row))}
              className={cn(
                'border-b border-border transition-colors last:border-b-0 hover:bg-surface-2',
                onRowClick && 'cursor-pointer',
              )}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cn(
                    'px-4',
                    CELL_PADDING[density],
                    column.align === 'right' && 'text-right tabular-nums',
                    HIDE_BELOW[column.hideBelow],
                    column.className,
                  )}
                >
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
