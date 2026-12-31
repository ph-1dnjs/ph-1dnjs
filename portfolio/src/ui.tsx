import type { ReactNode } from 'react'
import { has, isTodo, type Link, type Metric, type Text } from './types.ts'

/** 본문 한 조각. 아직 채우지 않은 자리는 점선 안내로 보여줍니다. */
export const T = ({ v }: { v: Text }) => (isTodo(v) ? <span className="todo">{v.todo}</span> : v)

export const Rows = ({ rows }: { rows: { label: string; value: ReactNode; show: boolean }[] }) => (
  <dl className="rows">
    {rows
      .filter((r) => r.show)
      .map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
  </dl>
)

export const textRow = (label: string, v: Text) => ({ label, value: <T v={v} />, show: has(v) })

export const Tags = ({ items }: { items: Text[] }) => (
  <ul className="tags">
    {items.map((t, i) => (
      <li key={i}>
        <T v={t} />
      </li>
    ))}
  </ul>
)

export const Links = ({ links }: { links: Link[] }) => (
  <div className="links">
    {links.map((l) => (
      <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
        {l.label}
      </a>
    ))}
  </div>
)

export const Metrics = ({ items }: { items: Metric[] }) =>
  items.length > 0 && (
    <div className="metrics">
      {items.map((m, i) => (
        <div key={i}>
          <span className="metric-label">
            <T v={m.label} />
          </span>
          <p className="metric-value">
            {has(m.before) && (
              <>
                <s>
                  <T v={m.before} />
                </s>
                <span aria-label="에서"> → </span>
              </>
            )}
            <strong>
              <T v={m.after} />
            </strong>
          </p>
          {has(m.how) && (
            <small>
              측정: <T v={m.how} />
            </small>
          )}
        </div>
      ))}
    </div>
  )
