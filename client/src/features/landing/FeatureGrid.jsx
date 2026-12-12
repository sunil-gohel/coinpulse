import { FEATURES } from './landing-features';

// D4: the four promises as a numbered list, no coloured icon tiles (DESIGN.md colour rules).
export function FeatureGrid() {
  return (
    <section aria-labelledby="features-title" className="mt-24 md:mt-32">
      <h2 id="features-title" className="text-2xl font-semibold md:text-3xl">
        Numbers you can check yourself
      </h2>
      <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
        {FEATURES.map(({ title, body }, i) => (
          <li key={title} className="flex gap-5 border-t border-border py-6">
            <span className="text-sm text-text-muted tabular-nums">0{i + 1}</span>
            <div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-1 text-sm text-text-muted">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
