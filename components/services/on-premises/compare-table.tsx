import { KeepHyphenated } from "@/components/ui/keep-hyphenated";
import type { OnPremisesPage } from "@/content/service-pages/on-premises";
import { cn } from "@/lib/utils";

/**
 * Cloud voice APIs beside the on-premises stack: our column is one lifted slab under a signal header. On phones
 * each row's name spans both columns; explicit roles keep it a table for assistive tech once it is a grid.
 */
export function CompareTable({ c, labelledBy }: { c: OnPremisesPage["compare"]; labelledBy: string }) {
  // Phones: the row itself paints the right half white, so our column stays one unbroken slab
  const row = "max-md:grid max-md:grid-cols-2";
  const slab = "max-md:border-t max-md:border-border max-md:bg-[linear-gradient(to_right,transparent_50%,var(--color-white)_50%)]";
  const last = c.rows.length - 1;
  return (
    <table role="table" aria-labelledby={labelledBy} className="mt-visual w-full table-fixed border-separate border-spacing-0 text-left max-md:block">
      <colgroup className="max-md:hidden">
        <col className="w-[22%]" />
        <col className="w-[37%]" />
        <col className="w-[41%]" />
      </colgroup>
      <thead role="rowgroup" className="max-md:block">
        <tr role="row" className={row}>
          <th role="columnheader" scope="col" className="max-md:sr-only">
            <span className="sr-only">{c.dimension}</span>
          </th>
          <th role="columnheader" scope="col" className="py-6 pr-4 align-bottom font-display text-lede font-medium text-muted-foreground md:pr-10 md:text-h3">
            {c.cloud}
          </th>
          <th role="columnheader" scope="col" className="rounded-t-card bg-signal px-4 py-6 align-bottom font-display text-lede font-medium text-on-signal md:px-8 md:py-8 md:text-h3">
            <KeepHyphenated text={c.ours} />
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block">
        {c.rows.map((r, i) => (
          <tr key={r.name} role="row" className={cn(row, slab, i === last && "max-md:rounded-b-card")}>
            <th role="rowheader" scope="row" className="border-border pr-6 align-top font-medium text-foreground max-md:col-span-2 max-md:w-1/2 max-md:pt-6 max-md:pb-2 md:border-t md:py-8">
              {r.name}
            </th>
            <td role="cell" className="border-border pr-4 pb-6 align-top text-[0.9375rem] leading-normal text-muted-foreground md:border-t md:py-8 md:pr-10 md:text-body">
              {r.cloud}
            </td>
            <td
              role="cell"
              className={cn(
                "border-border bg-white px-4 pb-6 align-top text-[0.9375rem] leading-normal font-medium text-foreground md:border-t md:px-8 md:py-8 md:text-body",
                i === last && "rounded-b-card",
              )}
            >
              {r.ours}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
