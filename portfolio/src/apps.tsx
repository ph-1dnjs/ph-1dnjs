import { type FormEvent, useEffect, useRef, useState } from 'react'
import { content } from './content.ts'
import { AppIcon, Avatar, Folder, FolderGlyph, SendGlyph } from './icons.tsx'
import { has, isTodo, type Case, type Project, type Text } from './types.ts'
import { Links, Metrics, Rows, T, Tags, textRow } from './ui.tsx'

const plain = (v: Text) => (isTodo(v) ? v.todo : v)

/** '이 Mac에 관하여' 창 */
export const About = () => {
  const { name, role, intro, summary, facts } = content.profile
  return (
    <div className="about">
      <Avatar />
      <h2>{name}</h2>
      <p className="sub">{role}</p>
      <dl className="specs">
        {facts
          .filter((f) => has(f.value))
          .map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <T v={f.value} />
              </dd>
            </div>
          ))}
      </dl>
      <div className="actions">
        <a className="push" href="#projects">
          프로젝트 보기
        </a>
        <a className="push" href="#resume">
          이력서 보기
        </a>
      </div>
      <div className="about-more">
        <p>{intro}</p>
        {summary.filter(has).map((s, i) => (
          <p key={i}>
            <T v={s} />
          </p>
        ))}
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

/** Finder 창 */
export const Projects = ({ sub }: { sub: string }) => {
  const { projects } = content
  const current = projects.find((p) => p.id === sub)
  const pane = useRef<HTMLDivElement>(null)
  useEffect(() => {
    pane.current?.scrollTo(0, 0)
  }, [sub])
  return (
    <div className="split">
      <nav className="sidebar" aria-label="프로젝트 목록">
        <a href="#projects" aria-current={current ? undefined : 'page'}>
          <FolderGlyph />
          모든 프로젝트
        </a>
        {(['회사', '개인'] as const).map((kind) => {
          const list = projects.filter((p) => p.kind === kind)
          return (
            list.length > 0 && (
              <div key={kind}>
                <h3>{kind}</h3>
                {list.map((p) => (
                  <a key={p.id} href={`#projects-${p.id}`} aria-current={p === current ? 'page' : undefined}>
                    <FolderGlyph />
                    {plain(p.name)}
                  </a>
                ))}
              </div>
            )
          )
        })}
      </nav>
      <div className="pane" ref={pane}>
        {current ? (
          <div className="doc">
            <ProjectDetail p={current} />
          </div>
        ) : (
          <div className="files">
            {projects.map((p) => (
              <a key={p.id} href={`#projects-${p.id}`}>
                <Folder />
                <span>{plain(p.name)}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** 캘린더 창 */
export const Career = () => (
  <div className="calendar">
    <h2>
      <strong>경력</strong>
    </h2>
    <ol>
      {content.jobs.map((j, i) => (
        <li key={i}>
          <p className="when">
            <T v={j.period} />
          </p>
          <div className={`event e${i % 3}`}>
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
      {[...content.activities, ...content.education].map((e, i) => (
        <li key={`e${i}`}>
          <p className="when">
            <T v={e.period} />
          </p>
          <div className="event school">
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
  </div>
)

/** 시스템 설정 창 */
export const Skills = () => {
  const [index, setIndex] = useState(0)
  const { name, role } = content.profile
  const group = content.skills[index]
  return (
    <div className="split">
      <nav className="sidebar" aria-label="기술 분류">
        <a className="account" href="#about">
          <Avatar />
          <span>
            <strong>{name}</strong>
            <small>{role}</small>
          </span>
        </a>
        {content.skills.map((g, i) => (
          <button key={g.group} type="button" aria-current={i === index ? 'page' : undefined} onClick={() => setIndex(i)}>
            <AppIcon name="skills" />
            {g.group}
          </button>
        ))}
      </nav>
      <div className="pane settings">
        <h2>{group.group}</h2>
        <dl>
          {group.items.map((s, i) => (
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
      </div>
    </div>
  )
}

/** 메모 창 */
export const Notes = () => {
  const [index, setIndex] = useState(0)
  const note = content.principles[index]
  return (
    <div className="split notes">
      <nav className="sidebar" aria-label="메모 목록">
        {content.principles.map((p, i) => (
          <button key={i} type="button" aria-current={i === index ? 'page' : undefined} onClick={() => setIndex(i)}>
            <span>
              <strong>{plain(p.title)}</strong>
              <small>{plain(p.body)}</small>
            </span>
          </button>
        ))}
      </nav>
      <article className="pane">
        <h2>
          <T v={note.title} />
        </h2>
        <p>
          <T v={note.body} />
        </p>
      </article>
    </div>
  )
}

/** Mail 작성 창 */
export const Contact = () => {
  const { message, email, links } = content.contact
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [status, setStatus] = useState('')
  const address = isTodo(email) ? '' : email
  const send = (e: FormEvent) => {
    e.preventDefault()
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('메일 앱을 열었습니다. 열리지 않으면 주소를 복사해 보내 주세요.')
  }
  const copy = () =>
    navigator.clipboard.writeText(address).then(
      () => setStatus('주소를 복사했습니다.'),
      () => setStatus('복사하지 못했습니다. 주소를 직접 선택해 주세요.'),
    )
  return (
    <form className="mail" onSubmit={send}>
      <div className="mail-row">
        <span>받는 사람:</span>
        <b>
          <T v={email} />
        </b>
        {address && (
          <button type="button" className="push" onClick={copy}>
            복사
          </button>
        )}
      </div>
      <div className="mail-row">
        <label htmlFor="mail-subject">제목:</label>
        <input id="mail-subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
      </div>
      <textarea id="mail-body" aria-label="내용" placeholder={message} value={body} onChange={(e) => setBody(e.target.value)} />
      <div className="mail-foot">
        <button type="submit" className="push primary" disabled={!address}>
          <SendGlyph />
          메일 앱으로 보내기
        </button>
        <Links links={links} />
        <p role="status">{status}</p>
      </div>
    </form>
  )
}
