import { FEATURES } from './landing-features';

export function FeatureGrid() {
  return (
    <section aria-labelledby="features-title" className="mt-20">
      <h2 id="features-title" className="text-center text-2xl font-semibold">
        Numbers you can check yourself
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <li key={title} className="rounded-xl border border-border bg-surface p-4 md:p-6">
            <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-text-muted">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
