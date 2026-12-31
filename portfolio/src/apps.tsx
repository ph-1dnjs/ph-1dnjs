import { useEffect, useRef, useState } from 'react'
import { content } from './content.ts'
import { Sparkle } from './pixel.tsx'
import { has, isTodo, type Case, type Project } from './types.ts'
import { Links, Metrics, Rows, T, Tags, textRow } from './ui.tsx'

export const About = () => {
  const { name, role, intro, summary, facts } = content.profile
  return (
    <div className="pad about">
      <div className="portrait">
        <Sparkle />
      </div>
      <div>
        <h2>{name}</h2>
        <p className="lead">
          {role}. {intro}
        </p>
        <Rows rows={facts.map((f) => textRow(f.label, f.value))} />
        <ul className="lines">
          {summary.filter(has).map((s, i) => (
            <li key={i}>
              <T v={s} />
            </li>
          ))}
        </ul>
        <div className="actions">
          <a className="btn solid" href="#projects">
            프로젝트 보기
          </a>
          <a className="btn" href="#resume">
            이력서 보기
          </a>
        </div>
      </div>
    </div>
  )
}

const CASE_STEPS = [
  ['problem', '문제'],
  ['cause', '원인'],
  ['decision', '판단'],
  ['action', '해결'],
  ['result', '결과'],
] as const

const CaseStudy = ({ c }: { c: Case }) => (
  <section className="case">
    <h3>
      <T v={c.title} />
    </h3>
    <Rows rows={CASE_STEPS.map(([key, label]) => textRow(label, c[key]))} />
    <Metrics items={c.metrics} />
  </section>
)

const ProjectDetail = ({ p }: { p: Project }) => (
  <article>
    <h2>
      <T v={p.name} />
    </h2>
    {has(p.tagline) && (
      <p className="lead">
        <T v={p.tagline} />
      </p>
    )}
    <Links links={p.links} />
    {p.images.length > 0 && (
      <div className={`shots ${p.imageShape}`} data-id={p.id}>
        {p.images.map((img) => (
          <img key={img.src} src={img.src} alt={img.alt} />
        ))}
      </div>
    )}
    <Rows
      rows={[
        textRow('기간', p.period),
        textRow('팀', p.team),
        textRow('역할', p.role),
        { label: '기술', value: <Tags items={p.stack} />, show: p.stack.length > 0 },
      ]}
    />
    {p.features.length > 0 && (
      <ul className="lines">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    )}
    {p.cases.map((c, i) => (
      <CaseStudy key={i} c={c} />
    ))}
    {has(p.retrospective) && (
      <section className="case">
        <h3>돌아보며</h3>
        <p>
          <T v={p.retrospective} />
        </p>
      </section>
    )}
  </article>
)

export const Projects = ({ sub }: { sub: string }) => {
  const { projects } = content
  const current = projects.find((p) => p.id === sub) ?? projects[0]
  const pane = useRef<HTMLDivElement>(null)
  useEffect(() => {
    pane.current?.scrollTo(0, 0)
  }, [current?.id])
  if (!current) return null
  return (
    <div className="finder">
      <nav aria-label="프로젝트 목록">
        {(['회사', '개인'] as const).map((kind) => {
          const list = projects.filter((p) => p.kind === kind)
          return (
            list.length > 0 && (
              <div key={kind}>
                <h3>{kind}</h3>
                {list.map((p) => (
                  <a key={p.id} href={`#projects-${p.id}`} aria-current={p === current ? 'page' : undefined}>
                    {isTodo(p.name) ? p.name.todo : p.name}
                  </a>
                ))}
              </div>
            )
          )
        })}
      </nav>
      <div className="pane" ref={pane}>
        <ProjectDetail p={current} />
      </div>
    </div>
  )
}

export const Career = () => (
  <div className="pad">
    <h2>경력</h2>
    <ol className="timeline">
      {content.jobs.map((j, i) => (
        <li key={i}>
          <p className="when">
            <T v={j.period} />
          </p>
          <div>
            <h3>
              <T v={j.company} />
            </h3>
            {has(j.title) && (
              <p className="strong">
                <T v={j.title} />
              </p>
            )}
            {has(j.about) && (
              <p>
                <T v={j.about} />
              </p>
            )}
            <ul className="lines">
              {j.achievements.filter(has).map((a, k) => (
                <li key={k}>
                  <T v={a} />
                </li>
              ))}
            </ul>
            {has(j.scope) && (
              <p>
                <T v={j.scope} />
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
    {content.education.length > 0 && (
      <>
        <h2>학력</h2>
        <ol className="timeline">
          {content.education.map((e, i) => (
            <li key={i}>
              <p className="when">
                <T v={e.period} />
              </p>
              <div>
                <h3>
                  <T v={e.title} />
                </h3>
                {has(e.detail) && (
                  <p>
                    <T v={e.detail} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </>
    )}
  </div>
)

export const Skills = () => (
  <div className="pad">
    <h2>기술</h2>
    {content.skills.map((g) => (
      <section key={g.group} className="skill-group">
        <h3>{g.group}</h3>
        <dl>
          {g.items.map((s, i) => (
            <div key={i}>
              <dt>
                <T v={s.name} />
              </dt>
              <dd>
                <T v={s.evidence} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    ))}
  </div>
)

export const Notes = () => (
  <div className="pad">
    <h2>일하는 방식</h2>
    {content.principles.map((p, i) => (
      <section key={i} className="case">
        <h3>
          <T v={p.title} />
        </h3>
        <p>
          <T v={p.body} />
        </p>
      </section>
    ))}
  </div>
)

export const Contact = () => {
  const { message, email, links } = content.contact
  const [copied, setCopied] = useState<'' | '복사했습니다' | '복사하지 못했습니다. 주소를 직접 선택해 주세요.'>('')
  return (
    <div className="pad">
      <h2>연락</h2>
      <p className="lead">{message}</p>
      {has(email) && (
        <p className="email">
          <T v={email} />
        </p>
      )}
      {typeof email === 'string' && email && (
        <div className="actions">
          <a className="btn solid" href={`mailto:${email}`}>
            메일 쓰기
          </a>
          <button
            type="button"
            className="btn"
            onClick={() =>
              navigator.clipboard.writeText(email).then(
                () => setCopied('복사했습니다'),
                () => setCopied('복사하지 못했습니다. 주소를 직접 선택해 주세요.'),
              )
            }
          >
            주소 복사
          </button>
        </div>
      )}
      <p role="status">{copied}</p>
      <Links links={links} />
    </div>
  )
}
