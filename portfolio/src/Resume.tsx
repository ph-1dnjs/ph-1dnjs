import { useEffect, type ReactNode } from 'react'
import { resumeEn } from './content.en.ts'
import { content } from './content.ts'
import { BackArrow, DoorGlyph, SaveGlyph } from './icons.tsx'
import { has, isTodo, type ResumeContent, type Text } from './types.ts'
import { Links, T } from './ui.tsx'

/** 왼쪽 좁은 열에 이름, 오른쪽에 내용을 두는 한 묶음 */
const Section = ({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) => (
  <section>
    <div className="rail">
      <h2 lang="en">{title}</h2>
      {note}
    </div>
    <div className="body">{children}</div>
  </section>
)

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

type Lang = 'ko' | 'en'
const LABEL = {
  ko: { stack: '기술', etc: '그 외', back: '뒤로', backLong: '맥북으로 돌아가기', leave: '나가기', save: 'PDF로 저장' },
  en: { stack: 'Stack', etc: 'Other work', back: 'Back', backLong: 'Back to the MacBook', leave: 'Leave', save: 'Save as PDF' },
}

const ProjectBrief = ({ p, lang }: { p: ResumeContent['projects'][number]; lang: Lang }) => (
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
      {p.stack.length > 0 && <p>
          {LABEL[lang].stack}: {plain(p.stack)}
        </p>}
      {p.links.length > 0 && <Links links={p.links} />}
    </div>
  </div>
)

const Records = ({ title, items }: { title: string; items: ResumeContent['education'] }) =>
  items.length > 0 && (
    <Section title={title}>
      {items.map((e, i) => (
        <div className="record" key={i}>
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
    </Section>
  )

/** 본명, 전화번호처럼 공개하지 않을 값. 내 컴퓨터의 `npm run dev`에서만 읽고, 빌드한 사이트에는 들어가지 않습니다. */
type Local = { name?: string; phone?: string; school?: string }
const LOCAL: Record<Lang, Local> = import.meta.env.DEV
  ? {
      ko: {
        name: import.meta.env.VITE_RESUME_NAME,
        phone: import.meta.env.VITE_RESUME_PHONE,
        school: import.meta.env.VITE_RESUME_SCHOOL,
      },
      en: {
        name: import.meta.env.VITE_RESUME_NAME_EN,
        phone: import.meta.env.VITE_RESUME_PHONE_EN,
        school: import.meta.env.VITE_RESUME_SCHOOL_EN,
      },
    }
  : { ko: {}, en: {} }

const { profile, projects, jobs, skills, activities, education, contact } = content
const RESUME: Record<Lang, ResumeContent> = {
  ko: {
    profile: { ...profile, total: profile.facts.find((f) => f.label === '경력')?.value ?? '' },
    projects,
    jobs,
    skills: skills.map((g) => ({ group: g.group, items: g.items.map((s) => s.name) })),
    activities,
    education,
    contact,
  },
  en: resumeEn,
}

/**
 * 제출용 이력서. 경력을 앞에 두고 프로젝트마다 핵심 세 줄만 싣습니다. 자세한 사례는 맥북 화면에 있습니다.
 * 인쇄하면 제출용 PDF가 됩니다.
 * 맥북에서 열었으면 맥북으로 돌아가고, 바로 들어왔으면 첫 화면으로 나갑니다.
 */
export const Resume = ({ lang, fromMac, onLeave }: { lang: Lang; fromMac: boolean; onLeave: () => void }) => {
  const { profile, projects, jobs, skills, activities, education, contact } = RESUME[lang]
  const local = LOCAL[lang]
  const label = LABEL[lang]
  const atWork = new Set(jobs.flatMap((j) => j.projects))
  const personal = projects.filter((p) => !atWork.has(p.id) && p.brief.length > 0)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [lang])
  return (
    <main className="resume" lang={lang}>
      {/* 읽는 데 방해되지 않게 오른쪽 위에 아이콘만 둡니다. */}
      <div className="aside">
        <button type="button" className="leave" aria-label={fromMac ? label.backLong : label.leave} onClick={onLeave}>
          {fromMac ? <BackArrow size={19} /> : <DoorGlyph />}
          <span>{fromMac ? label.back : label.leave}</span>
        </button>
        {lang === 'ko' ? (
          <a className="lang" href="#resume-en" lang="en" hrefLang="en" aria-label="English resume">
            EN
          </a>
        ) : (
          <a className="lang" href="#resume" lang="ko" hrefLang="ko" aria-label="한국어 이력서">
            한
          </a>
        )}
        <button type="button" className="save" aria-label={label.save} onClick={() => window.print()}>
          <SaveGlyph />
          <span>{label.save}</span>
        </button>
      </div>
      <article>
        <header>
          <div>
            <h1>{local.name || profile.name}</h1>
            <p className="lead">{profile.role}</p>
          </div>
          <dl className="reach">
            {local.phone && (
              <div>
                <dt lang="en">Phone</dt>
                <dd>
                  <a href={`tel:${local.phone}`}>{local.phone}</a>
                </dd>
              </div>
            )}
            {has(contact.email) && (
              <div>
                <dt lang="en">Email</dt>
                <dd>{isTodo(contact.email) ? <T v={contact.email} /> : <a href={`mailto:${contact.email}`}>{contact.email}</a>}</dd>
              </div>
            )}
            {contact.links.map((l) => (
              <div key={l.url}>
                <dt>{l.label}</dt>
                <dd>
                  <a href={l.url} target="_blank" rel="noreferrer">
                    {l.url.replace(/^https?:\/\//, '')}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {profile.summary.some(has) && (
          <Section title="Profile">
            <Lines items={profile.summary} />
          </Section>
        )}

        {jobs.length > 0 && (
          <Section
            title="Experience"
            note={
              has(profile.total) && (
                <p>
                  <T v={profile.total} />
                </p>
              )
            }
          >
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
                    <ProjectBrief key={p.id} p={p} lang={lang} />
                  ))}
                  {j.extra.length > 0 && (
                    <div className="brief">
                      <h4>{label.etc}</h4>
                      <Lines items={j.extra} />
                    </div>
                  )}
                </div>
              )
            })}
          </Section>
        )}

        {personal.length > 0 && (
          <Section title="Projects">
            {personal.map((p) => (
              <ProjectBrief key={p.id} p={p} lang={lang} />
            ))}
          </Section>
        )}

        {skills.length > 0 && (
          <Section title="Skills">
            <dl className="rows">
              {skills
                .filter((g) => g.items.length > 0)
                .map((g) => (
                  <div key={g.group}>
                    <dt>{g.group}</dt>
                    <dd>{plain(g.items)}</dd>
                  </div>
                ))}
            </dl>
          </Section>
        )}

        <Records title="Activities" items={activities} />
        <Records title="Education" items={local.school ? [{ ...education[0], title: local.school }, ...education.slice(1)] : education} />
      </article>
    </main>
  )
}
