import { useState } from 'react';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { CoinCell } from '@/components/shared/CoinCell';
import { DataTable } from '@/components/shared/DataTable';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useDensity } from '@/hooks/use-local-setting';
import { formatCurrency, formatQuantity } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useTransactionDialog } from './transaction-dialog-context';
import { useDeleteTransaction } from './use-portfolio';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const formatDate = (iso) => dateFormat.format(new Date(iso));
// What actually left or reached the wallet: the fee is added to a buy and taken from a sale.
const total = (tx) => tx.quantity * tx.pricePerCoin + (tx.type === 'buy' ? tx.fee : -tx.fee);

function TypeBadge({ type }) {
  return (
    <span
      className={cn(
        'inline-block rounded-md px-2 py-0.5 text-xs font-medium',
        type === 'buy' ? 'bg-profit/10 text-profit' : 'bg-loss/10 text-loss',
      )}
    >
      {type === 'buy' ? 'Buy' : 'Sell'}
    </span>
  );
}

// USER_FLOWS Flow 7.1: row menu (⋯) → Edit or Delete.
function RowMenu({ tx, onDelete }) {
  const { open } = useTransactionDialog();
  return (
    // Not modal: the menu opens a dialog, and two modal layers fighting over focus can leave the page unclickable.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`Actions for ${tx.type} of ${tx.coinName} on ${formatDate(tx.date)}`}
        className="inline-grid size-11 place-items-center rounded-lg text-text-muted group-data-[density=compact]/table:size-8 hover:bg-surface-2 hover:text-text"
      >
        <MoreHorizontal className="size-5" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass! w-40 border">
        <DropdownMenuItem onSelect={() => open({ transaction: tx })}>
          <Pencil aria-hidden="true" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onDelete(tx)} className="text-loss focus:text-loss">
          <Trash2 aria-hidden="true" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const columns = (onDelete) => [
  { key: 'date', header: 'Date', cell: (tx) => <span className="whitespace-nowrap">{formatDate(tx.date)}</span> },
  { key: 'type', header: 'Type', cell: (tx) => <TypeBadge type={tx.type} /> },
  { key: 'coin', header: 'Coin', cell: (tx) => <CoinCell image={tx.image} name={tx.coinName} symbol={tx.symbol} /> },
  { key: 'quantity', header: 'Quantity', align: 'right', cell: (tx) => formatQuantity(tx.quantity) },
  { key: 'price', header: 'Price', align: 'right', hideBelow: 'lg', cell: (tx) => formatCurrency(tx.pricePerCoin) },
  { key: 'total', header: 'Total', align: 'right', cell: (tx) => formatCurrency(total(tx)) },
  {
    key: 'menu',
    header: <span className="sr-only">Actions</span>,
    className: 'w-14 py-1 pr-2 pl-0',
    cell: (tx) => <RowMenu tx={tx} onDelete={onDelete} />,
  },
];

const mobileCard = (onDelete) =>
  function TransactionCard(tx) {
    return (
      <div className="flex items-center gap-3 rounded-xl bg-surface py-3 pr-1 pl-4">
        <div className="min-w-0 flex-1 space-y-1">
          {/* Name only on the first line: at 360px a logo + name + symbol leaves the name cut off. */}
          <div className="flex min-w-0 items-center gap-2">
            <TypeBadge type={tx.type} />
            <span className="truncate font-medium">{tx.coinName}</span>
          </div>
          <p className="text-xs text-text-muted tabular-nums">
            {formatDate(tx.date)} · {formatQuantity(tx.quantity)} <span className="uppercase">{tx.symbol}</span> @{' '}
            {formatCurrency(tx.pricePerCoin)}
          </p>
        </div>
        <span className="shrink-0 text-sm font-medium tabular-nums">{formatCurrency(total(tx))}</span>
        <RowMenu tx={tx} onDelete={onDelete} />
      </div>
    );
  };

/** USER_FLOWS Flow 7: transactions, newest first (the server's order), with edit and delete. */
export function TransactionsTable({ transactions }) {
  const [pendingDelete, setPendingDelete] = useState(null);
  const remove = useDeleteTransaction();
  const [density] = useDensity();

  const confirmDelete = () =>
    remove.mutate(pendingDelete.id, {
      onSuccess: () => {
        toast.success('Transaction deleted');
        setPendingDelete(null);
      },
      // e.g. deleting a buy that a later sale depends on: the server explains which sale.
      onError: (error) => toast.error(error.message),
    });

  return (
    <>
      <DataTable
        caption="Your transactions"
        columns={columns(setPendingDelete)}
        rows={transactions}
        getRowKey={(tx) => tx.id}
        renderMobileCard={mobileCard(setPendingDelete)}
        density={density}
      />
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Delete this transaction?"
        description="This can't be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        isPending={remove.isPending}
      />
    </>
  );
}
