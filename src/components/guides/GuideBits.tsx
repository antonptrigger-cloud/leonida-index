import Link from "next/link";

/** Small building blocks shared by the evergreen guide pages (Confirmed / Reported tags, headings, lists, tables). */

export const R = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-orange" title="One outlet's report, or outlets that disagree. Not confirmed by Rockstar or by a second main outlet.">
    Reported
  </span>
);
export const C = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-turq" title="Described by two or more main outlets.">
    Confirmed
  </span>
);
export const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-orange hover:text-pink">
    {children}
  </Link>
);
export const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="vc-display text-3xl text-ink">
    {children}
  </h2>
);
export const H3 = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <h3 id={id} className="vc-display mt-8x text-2xl text-ink">
    {children}
  </h3>
);
export const Steps = ({ children }: { children: React.ReactNode }) => (
  <ol className="mt-4x flex max-w-2xl list-decimal flex-col gap-3x pl-6x text-ink-2 marker:font-bold marker:text-pink">{children}</ol>
);
export const Bullets = ({ children }: { children: React.ReactNode }) => <ul className="mt-4x flex max-w-2xl flex-col gap-3x">{children}</ul>;
export const B = ({ children }: { children: React.ReactNode }) => <li className="vc-bar text-ink-2">{children}</li>;
export const Suggest = ({ children }: { children: React.ReactNode }) => (
  <>
    <strong className="text-ink">Our suggestion:</strong> {children}
  </>
);
export const Note = ({ children }: { children: React.ReactNode }) => <p className="mt-4x max-w-2xl text-sm text-muted">{children}</p>;

const TH = "py-2x pr-4x text-xs font-bold uppercase tracking-[0.14em] text-muted";

/** A responsive table. `cols` are header labels; each row is an array of cells (strings or nodes). */
export function DataTable({ cols, rows, min = "34rem", caption }: { cols: string[]; rows: React.ReactNode[][]; min?: string; caption?: string }) {
  return (
    <div className="mt-4x overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm text-ink-2" style={{ minWidth: min }}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-pink/20">
            {cols.map((c) => (
              <th key={c} scope="col" className={TH}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-pink/10 align-top">
              {r.map((cell, j) => (
                <td key={j} className={j === 1 ? "py-2x pr-4x font-semibold text-ink" : "py-2x pr-4x"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HowWeCheck() {
  return (
    <div className="vc-card p-6x [border-left-color:#00d4ff]">
      <h2 className="vc-kicker">How we check</h2>
      <p className="mt-4x text-sm text-ink-2">
        Confirmed needs two main outlets. A claim from a single outlet is attributed to it and marked Reported, and where outlets disagree we show both versions. Our own advice is marked Our suggestion.
      </p>
    </div>
  );
}

export function MoreGuides({ links }: { links: [string, string][] }) {
  return (
    <div className="vc-card p-6x">
      <h2 className="vc-kicker">More guides</h2>
      <ul className="mt-4x flex flex-col gap-2x text-sm">
        {links.map(([href, label]) => (
          <li key={href}>
            <A href={href}>{label}</A>
          </li>
        ))}
      </ul>
    </div>
  );
}
