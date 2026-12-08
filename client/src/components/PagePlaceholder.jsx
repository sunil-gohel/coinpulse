// Temporary content for pages that later tasks build. Keeps every route reachable from day one.
export function PagePlaceholder({ title, task }) {
  return (
    <section>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-text-muted">This page is built in {task}.</p>
    </section>
  );
}
