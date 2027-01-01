import { useEffect } from 'react'
import { content } from './content.ts'
import { BackArrow, DoorGlyph, SaveGlyph } from './icons.tsx'
import { has, isTodo, type Content, type Project, type Text } from './types.ts'
import { Links, T } from './ui.tsx'

const Lines = ({ items }: { items: Text[] }) => (
  <ul className="lines">
    {items.filter(has).map((v, i) => (
      <li key={i}>
        <T v={v} />
      </li>
    ))}
  </ul>
)

/** 쉼표로 이은 한 줄. 태그보다 짧고, 이력서를 읽는 프로그램도 그대로 읽습니다. */
const plain = (items: Text[]) =>
  items
    .filter(has)
    .map((v) => (isTodo(v) ? v.todo : v))
    .join(', ')

const ProjectBrief = ({ p }: { p: Project }) => (
  <div className="brief">
    <div className="headline">
      <h4>
        <T v={p.name} />
      </h4>
      <span>
        <T v={p.period} />
      </span>
    </div>
    <p className="meta">
      {[p.role, p.team].filter(has).map((v, i) => (
        <span key={i}>
          <T v={v} />
        </span>
      ))}
    </p>
    <Lines items={p.brief} />
    <div className="stack">
      {p.stack.length > 0 && <p>기술: {plain(p.stack)}</p>}
      {p.links.length > 0 && <Links links={p.links} />}
    </div>
  </div>
)

const Records = ({ title, items }: { title: string; items: Content['education'] }) =>
  items.length > 0 && (
    <section>
      <h2>{title}</h2>
      {items.map((e, i) => (
        <div className="entry" key={i}>
          <div className="headline">
            <h3>
              <T v={e.title} />
            </h3>
            <span>
              <T v={e.period} />
            </span>
          </div>
          {has(e.detail) && (
            <p>
              <T v={e.detail} />
            </p>
          )}
        </div>
      ))}
    </section>
  )

/** 본명, 전화번호처럼 공개하지 않을 값. 내 컴퓨터의 `npm run dev`에서만 읽고, 빌드한 사이트에는 들어가지 않습니다. */
const local: { name?: string; phone?: string; school?: string } = import.meta.env.DEV
  ? {
      name: import.meta.env.VITE_RESUME_NAME,
      phone: import.meta.env.VITE_RESUME_PHONE,
      school: import.meta.env.VITE_RESUME_SCHOOL,
    }
  : {}

/**
 * 제출용 이력서. 경력을 앞에 두고 프로젝트마다 핵심 세 줄만 싣습니다. 자세한 사례는 맥북 화면에 있습니다.
 * 인쇄하면 제출용 PDF가 됩니다.
 * 맥북에서 열었으면 맥북으로 돌아가고, 바로 들어왔으면 첫 화면으로 나갑니다.
 */
export const Resume = ({ fromMac, onLeave }: { fromMac: boolean; onLeave: () => void }) => {
  const { profile, projects, jobs, skills, activities, education, contact } = content
  const total = profile.facts.find((f) => f.label === '경력')?.value
  const atWork = new Set(jobs.flatMap((j) => j.projects))
  const personal = projects.filter((p) => !atWork.has(p.id) && p.brief.length > 0)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <main className="resume">
      {/* 읽는 데 방해되지 않게 오른쪽 위에 아이콘만 둡니다. */}
      <div className="aside">
        <button type="button" className="leave" aria-label={fromMac ? '맥북으로 돌아가기' : '나가기'} onClick={onLeave}>
          {fromMac ? <BackArrow size={19} /> : <DoorGlyph />}
          <span>{fromMac ? '뒤로' : '나가기'}</span>
        </button>
        <button type="button" className="save" aria-label="PDF로 저장" onClick={() => window.print()}>
          <SaveGlyph />
          <span>PDF로 저장</span>
        </button>
      </div>
      <article>
        <header>
          <h1>{local.name || profile.name}</h1>
          <p className="lead">{profile.role}</p>
          <div className="links">
            {local.phone && <a href={`tel:${local.phone}`}>{local.phone}</a>}
            {has(contact.email) &&
              (isTodo(contact.email) ? <T v={contact.email} /> : <a href={`mailto:${contact.email}`}>{contact.email}</a>)}
            {contact.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                {l.url.replace(/^https?:\/\//, '')}
              </a>
            ))}
          </div>
          <Lines items={profile.summary} />
        </header>

        {jobs.length > 0 && (
          <section>
            <h2>
              경력{' '}
              {total && has(total) && (
                <small>
                  <T v={total} />
                </small>
              )}
            </h2>
            {jobs.map((j, i) => {
              const mine = projects.filter((p) => j.projects.includes(p.id) && p.brief.length > 0)
              return (
                <div className="entry" key={i}>
                  <div className="headline">
                    <h3>
                      <T v={j.company} />
                    </h3>
                    <span>
                      <T v={j.period} />
                    </span>
                  </div>
                  <p className="meta">
                    {[j.title, j.about].filter(has).map((v, k) => (
                      <span key={k}>
                        <T v={v} />
                      </span>
                    ))}
                  </p>
                  {mine.map((p) => (
                    <ProjectBrief key={p.id} p={p} />
                  ))}
                  {j.extra.length > 0 && (
                    <div className="brief">
                      <h4>그 외</h4>
                      <Lines items={j.extra} />
                    </div>
                  )}
                </div>
              )
            })}
          </section>
        )}

        {personal.length > 0 && (
          <section>
            <h2>개인 프로젝트</h2>
            {personal.map((p) => (
              <ProjectBrief key={p.id} p={p} />
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2>기술</h2>
            <dl className="rows">
              {skills
                .filter((g) => g.items.length > 0)
                .map((g) => (
                  <div key={g.group}>
                    <dt>{g.group}</dt>
                    <dd>{plain(g.items.map((s) => s.name))}</dd>
                  </div>
                ))}
            </dl>
          </section>
        )}

        <Records title="활동과 수상" items={activities} />
        <Records title="학력" items={local.school ? [{ ...education[0], title: local.school }, ...education.slice(1)] : education} />
      </article>
    </main>
  )
}
