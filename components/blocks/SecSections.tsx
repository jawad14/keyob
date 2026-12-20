/* eslint-disable no-restricted-syntax --
 * Security practice blocks share the erp-* typographic scale; the sec-*
 * additions live in globals.css next to it. */
import Link from 'next/link';
import type { ErpSectionHead, ErpWhy } from '@/config/keyob-erp';
import type {
  SecConnect as SecConnectData,
  SecDefinition,
  SecTable,
} from '@/config/keyob-security';
import { ErpSecHead } from './ErpSections';

export function SecDefinitionSection({ head, def }: { head: ErpSectionHead; def: SecDefinition }) {
  return (
    <section className="erp-sct" id="what">
      <div className="wrap">
        <ErpSecHead head={head} centered />
        <div className="sec-def" data-reveal>
          <div className="sec-def-k">Definition</div>
          <p>
            <strong>{def.lead}</strong> {def.rest}
          </p>
          <p>{def.second}</p>
        </div>
      </div>
    </section>
  );
}

export function SecListSection({ head, items }: { head: ErpSectionHead; items: string[] }) {
  return (
    <section className="erp-sct">
      <div className="wrap">
        <ErpSecHead head={head} />
        <ul className="sec-sig" data-reveal>
          {items.map((it) => (
            <li key={it}>
              <span className="erp-tk" aria-hidden="true">
                →
              </span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SecCardsSection({ head, items }: { head: ErpSectionHead; items: ErpWhy[] }) {
  return (
    <section className="erp-sct erp-sct--ice">
      <div className="wrap">
        <ErpSecHead head={head} />
        <div className="sec-dgrid">
          {items.map((d, i) => (
            <div
              key={d.n}
              className="sec-dcard"
              data-reveal
              style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
            >
              <div className="sec-dcard-n">{d.n}</div>
              <div>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SecTableSection({
  head,
  table,
  id,
}: {
  head: ErpSectionHead;
  table: SecTable;
  id?: string;
}) {
  return (
    <section className="erp-sct" id={id}>
      <div className="wrap">
        <ErpSecHead head={head} />
        <div className="sec-tscroll" data-reveal>
          <table className="sec-table">
            <thead>
              <tr>
                <td />
                {table.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.cells.map((cell, i) => (
                    <td key={`${r.label}-${i}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function SecConnectSection({ data }: { data: SecConnectData }) {
  return (
    <section className="erp-sct erp-sct--dark">
      <div className="wrap">
        <ErpSecHead head={data.head} onDark />
        <div className="erp-steps sec-steps-narrow">
          {data.items.map((s) => (
            <div key={s.title} className="erp-stp" data-reveal>
              <span className="erp-stp-node" aria-hidden="true" />
              <span className="erp-stp-k">{s.k}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <p className="erp-sub sec-connect-note" data-reveal>
          {data.note}{' '}
          <Link className="erp-lnk" href={data.link.href}>
            {data.link.label} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
