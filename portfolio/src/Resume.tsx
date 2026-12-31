import { useEffect } from 'react'
import { content } from './content.ts'
import { Chevron, SaveGlyph } from './icons.tsx'
import { has } from './types.ts'
import { Links, Metrics, Rows, T, Tags, textRow } from './ui.tsx'

/** 같은 내용을 한 줄기로 읽는 화면. 인쇄하면 제출용 PDF가 됩니다. */
export const Resume = ({ onDesktop }: { onDesktop: () => void }) => {
  const { profile, projects, jobs, skills, education, contact } = content
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <main className="resume">
      {/* 읽는 데 방해되지 않게 종이 바깥 여백에 아이콘만 둡니다. */}
      <a className="aside back-to-mac" href="#about" aria-label="맥북으로 돌아가기" onClick={onDesktop}>
        <Chevron />
        <span>맥북</span>
      </a>
      <button type="button" className="aside save" aria-label="PDF로 저장" onClick={() => window.print()}>
        <SaveGlyph />
        <span>PDF로 저장</span>
      </button>
      <article>
        <header>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.role}</p>
          {has(contact.email) && (
            <p>
              <T v={contact.email} />
            </p>
          )}
          <Links links={contact.links} />
          <ul className="lines">
            {profile.summary.filter(has).map((s, i) => (
              <li key={i}>
                <T v={s} />
              </li>
            ))}
          </ul>
        </header>

        {jobs.length > 0 && (
          <section>
            <h2>경력</h2>
            {jobs.map((j, i) => (
              <div className="entry" key={i}>
                <h3>
                  <T v={j.company} />
                </h3>
                <p className="meta">
                  <T v={j.title} /> · <T v={j.period} />
                </p>
                <ul className="lines">
                  {j.achievements.filter(has).map((a, k) => (
                    <li key={k}>
                      <T v={a} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2>프로젝트</h2>
            {projects.map((p) => (
              <div className="entry" key={p.id}>
                <h3>
                  <T v={p.name} />
                </h3>
                <p>
                  <T v={p.tagline} />
                </p>
                <Rows
                  rows={[
                    textRow('기간', p.period),
                    textRow('역할', p.role),
                    { label: '기술', value: <Tags items={p.stack} />, show: p.stack.length > 0 },
                  ]}
                />
                {p.cases.map((c, i) => (
                  <div className="brief" key={i}>
                    <h4>
                      <T v={c.title} />
                    </h4>
                    <Rows rows={[textRow('문제', c.problem), textRow('해결', c.action), textRow('결과', c.result)]} />
                    <Metrics items={c.metrics} />
                  </div>
                ))}
                <Links links={p.links} />
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2>기술</h2>
            <Rows
              rows={skills.map((g) => ({
                label: g.group,
                value: <Tags items={g.items.map((s) => s.name)} />,
                show: g.items.length > 0,
              }))}
            />
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2>학력</h2>
            {education.map((e, i) => (
              <div className="entry" key={i}>
                <h3>
                  <T v={e.title} />
                </h3>
                <p className="meta">
                  <T v={e.period} />
                </p>
                {has(e.detail) && (
                  <p>
                    <T v={e.detail} />
                  </p>
                )}
              </div>
            ))}
          </section>
        )}
      </article>
    </main>
  )
}
