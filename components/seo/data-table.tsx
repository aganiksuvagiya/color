import type { DataTable } from "@/lib/seo/content";

/** A table of real values; the first cell of a row can carry a color dot. */
export function DataTableView({ table }: { table: DataTable }) {
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-black/[0.07]">
      <table className="w-full min-w-[560px] text-left">
        <thead>
          <tr className="border-b border-black/[0.07] bg-[#fafafa]">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 text-[12px] font-semibold text-[#1c1712]/60">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[0.06]">
          {table.rows.map(({ hex, cells: [first, ...rest] }) => (
            <tr key={first}>
              <th scope="row" className="px-4 py-3 text-[14px] font-semibold">
                <span className="flex items-center gap-2.5">
                  {hex && <span className="h-5 w-5 shrink-0 rounded-full ring-1 ring-inset ring-black/15" style={{ backgroundColor: hex }} aria-hidden="true" />}
                  {first}
                </span>
              </th>
              {rest.map((cell, i) => (
                <td key={i} className="px-4 py-3 text-[14px] tabular-nums text-[#1c1712]/65">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
