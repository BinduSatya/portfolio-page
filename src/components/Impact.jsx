import { productionSystems, whyHireMe } from '../data/portfolio';

// Moved out of the hero unchanged, so the first screen stays simple.
const Impact = () => (
  <div>
    <div className="walk" data-anchor="walk-impact" aria-hidden="true" />
  <div className="grid gap-6 lg:grid-cols-2">
    <div className="panel">
      <h2 className="text-lg font-heading font-bold text-[var(--color-primary)] mb-4">
        Production Impact (&ldquo;Why Hire Me?&rdquo;)
      </h2>
      <ul className="grid gap-4">
        {whyHireMe.map((impact) => (
          <li key={impact} className="flex items-start gap-3">
            <span className="text-[var(--color-primary)] font-bold text-lg leading-none" aria-hidden="true">✓</span>
            <span className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{impact}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="overflow-x-auto rounded-[1.4rem] bg-[var(--color-bg-card)] p-2">
      <table className="w-full h-full text-left border-collapse code-text text-xs md:text-sm">
        <caption className="sr-only">Production systems</caption>
        <thead>
          <tr className="border-b border-[var(--line)] text-[var(--color-text-muted)] text-[10px] uppercase tracking-wider">
            <th className="p-3 pl-4 font-semibold">System</th>
            <th className="p-3 font-semibold">Scale</th>
            <th className="p-3 pr-4 font-semibold">Tech Stack</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)]">
          {productionSystems.map((row) => (
            <tr key={row.name}>
              <td className="p-3 pl-4 font-bold text-[var(--color-text-primary)]">{row.name}</td>
              <td className="p-3 text-[var(--color-secondary)]">{row.scale}</td>
              <td className="p-3 pr-4 text-[var(--color-primary)]">{row.tech}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  </div>
);

export default Impact;
