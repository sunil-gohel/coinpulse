// Shared frame for the login and register pages: full width on mobile, a 400px card from 640px up.
export function AuthCard({ title, description, children, footer }) {
  return (
    <div className="mx-auto w-full max-w-100 sm:rounded-xl sm:border sm:border-border sm:bg-surface sm:p-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-1 text-sm text-text-muted">{description}</p>
      <div className="mt-6">{children}</div>
      <p className="mt-6 text-center text-sm text-text-muted">{footer}</p>
    </div>
  );
}
