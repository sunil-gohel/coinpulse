import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { FormField } from '@/components/forms/FormField';
import { SegmentedControl } from '@/components/shared/SegmentedControl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCoin } from '@/features/market/use-coin';
import { fieldProps } from '@/lib/field-props';
import { toastWithRetry } from '@/lib/form-errors';
import { CoinCombobox } from './CoinCombobox';
import { TransactionActions } from './TransactionActions';
import { TransactionPreview } from './TransactionPreview';
import {
  applyServerError,
  emptyValues,
  parseAmount,
  pricePerCoin,
  toChanges,
  toPayload,
  todayLocal,
  transactionSchema,
  valuesFromTransaction,
} from './transaction-form';
import { useCreateTransaction, useHoldings, useUpdateTransaction } from './use-portfolio';

const TYPE_OPTIONS = [
  { value: 'buy', label: 'Buy', activeClassName: 'data-[state=on]:text-profit' },
  { value: 'sell', label: 'Sell', activeClassName: 'data-[state=on]:text-loss' },
];
const decimalProps = { inputMode: 'decimal', autoComplete: 'off', placeholder: '0.00' };
const tidy = (n) => String(Number(n.toPrecision(10))); // 0.1 + 0.2 → "0.3", not "0.30000000000000004"

/**
 * USER_FLOWS Flow 6 / 7.2. `transaction` set = edit mode. `coin` / `type` pre-fill a new one.
 * Research F3: the price is filled with the current price once; after the user types in it,
 * nothing overwrites it. "Total spent" mode lets them type what they paid instead of the per-coin price.
 */
export function TransactionForm({ transaction, coin, type, onDone }) {
  const isEdit = Boolean(transaction);
  const [original] = useState(() => (isEdit ? valuesFromTransaction(transaction) : null));
  const [showNote, setShowNote] = useState(Boolean(transaction?.note));
  const create = useCreateTransaction();
  const update = useUpdateTransaction();
  const { register, handleSubmit, control, setValue, getValues, reset, setError, setFocus, formState } = useForm({
    resolver: zodResolver(transactionSchema),
    mode: 'onTouched',
    defaultValues: original ?? emptyValues({ coin, type }),
  });
  const { errors, dirtyFields } = formState;
  const values = useWatch({ control });
  const coinQuery = useCoin(values.coin?.id, { enabled: !isEdit });
  const holding = useHoldings().data?.holdings.find((h) => h.coinId === values.coin?.id);
  const currentPrice = coinQuery.data?.currentPrice;

  useEffect(() => {
    // Typing in the price makes it dirty; setValue (our auto-fill) and reset do not.
    if (isEdit || dirtyFields.price || typeof currentPrice !== 'number') return;
    const quantity = parseAmount(getValues('quantity'));
    if (getValues('priceMode') === 'perCoin') setValue('price', tidy(currentPrice));
    else if (quantity > 0) setValue('price', (currentPrice * quantity).toFixed(2));
  }, [currentPrice, isEdit, dirtyFields.price, getValues, setValue]);

  const switchPriceMode = (mode) => {
    const perCoin = pricePerCoin(getValues());
    const quantity = parseAmount(getValues('quantity'));
    setValue('priceMode', mode);
    if (!Number.isFinite(perCoin)) return;
    if (mode === 'total' && quantity > 0) setValue('price', (perCoin * quantity).toFixed(2));
    if (mode === 'perCoin') setValue('price', tidy(perCoin));
  };

  const fail = (error, retry) => {
    if (!applyServerError(error, setError)) toastWithRetry(error, retry);
  };

  const onSubmit = (data, event) => {
    const addAnother = event?.nativeEvent?.submitter?.value === 'another';
    if (isEdit) {
      const changes = toChanges(data, original);
      if (Object.keys(changes).length === 0) return onDone();
      return update.mutate(
        { id: transaction.id, changes },
        {
          onSuccess: () => {
            toast.success('Transaction updated');
            onDone();
          },
          onError: (e) => fail(e, () => onSubmit(data, event)),
        },
      );
    }
    create.mutate(toPayload(data), {
      onSuccess: () => {
        toast.success('Transaction added');
        if (!addAnother) return onDone();
        // Same coin and type, fresh numbers: ready for the next trade of a batch.
        reset({ ...emptyValues({ coin: data.coin, type: data.type }), price: currentPrice ? tidy(currentPrice) : '' });
        // After the reset has rendered, so the focus lands on the fresh input.
        requestAnimationFrame(() => setFocus('quantity'));
      },
      onError: (e) => fail(e, () => onSubmit(data, event)),
    });
  };

  const isBuy = values.type === 'buy';
  const priceLabel =
    values.priceMode === 'perCoin'
      ? 'Price per coin (USD)'
      : isBuy
        ? 'Total spent (USD, without fee)'
        : 'Total received (USD, before fee)';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <SegmentedControl
        label="Transaction type"
        value={values.type}
        onChange={(next) => setValue('type', next)}
        options={TYPE_OPTIONS}
      />

      <FormField id="tx-coin" label="Coin" error={errors.coin?.message}>
        <CoinCombobox
          id="tx-coin"
          value={values.coin}
          disabled={isEdit}
          error={errors.coin}
          onChange={(next) => setValue('coin', next, { shouldValidate: Boolean(next) })}
        />
      </FormField>

      <FormField id="tx-quantity" label="Quantity" error={errors.quantity?.message}>
        <div className="relative">
          <Input {...decimalProps} {...fieldProps('tx-quantity', errors.quantity)} {...register('quantity')} />
          {!isBuy && !isEdit && holding && (
            <Button
              type="button"
              variant="ghost"
              className="absolute top-1/2 right-1 h-9 -translate-y-1/2 px-3 text-text underline underline-offset-4"
              onClick={() => setValue('quantity', String(holding.quantity), { shouldValidate: true })}
            >
              Max
            </Button>
          )}
        </div>
      </FormField>

      <div className="space-y-2">
        <SegmentedControl
          label="How do you want to enter the price?"
          value={values.priceMode}
          onChange={switchPriceMode}
          options={[
            { value: 'perCoin', label: 'Price per coin' },
            { value: 'total', label: isBuy ? 'Total spent' : 'Total received' },
          ]}
        />
        <FormField id="tx-price" label={priceLabel} error={errors.price?.message}>
          <Input {...decimalProps} {...fieldProps('tx-price', errors.price)} {...register('price')} />
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FormField id="tx-date" label="Date" error={errors.date?.message}>
          <Input type="date" max={todayLocal()} {...fieldProps('tx-date', errors.date)} {...register('date')} />
        </FormField>
        <FormField id="tx-fee" label="Fee (USD, optional)" error={errors.fee?.message}>
          <Input {...decimalProps} {...fieldProps('tx-fee', errors.fee)} {...register('fee')} />
        </FormField>
      </div>

      {showNote ? (
        <FormField id="tx-note" label="Note (optional)" error={errors.note?.message}>
          <Input maxLength={200} {...fieldProps('tx-note', errors.note)} {...register('note')} />
        </FormField>
      ) : (
        <Button type="button" variant="link" className="h-auto px-0" onClick={() => setShowNote(true)}>
          + Add a note
        </Button>
      )}

      <TransactionPreview values={values} holding={holding} />
      <TransactionActions isEdit={isEdit} isPending={create.isPending || update.isPending} />
    </form>
  );
}
