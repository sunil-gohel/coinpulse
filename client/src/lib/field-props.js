/** Props that link an input to its label and error text for screen readers. */
export function fieldProps(id, error, { hasHint = false } = {}) {
  let describedBy;
  if (error) describedBy = `${id}-error`;
  else if (hasHint) describedBy = `${id}-hint`;
  return { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy };
}
