/** 아직 채우지 않은 자리. 화면에는 점선 안내로 보이고 `npm run todo`가 찾아냅니다. */
export type Todo = { todo: string }
/** 문자열을 넣으면 그대로 보이고, 빈 문자열('')을 넣으면 그 항목이 화면에서 사라집니다. */
export type Text = string | Todo

export const todo = (guide: string): Todo => ({ todo: guide })
export const isTodo = (v: unknown): v is Todo => typeof v === 'object' && v !== null && 'todo' in v
export const has = (v: Text | undefined): v is Text => v !== undefined && v !== ''

export type Link = { label: string; url: string }

export type Metric = {
  /** 무엇을 쟀는지 */
  label: Text
  before: Text
  after: Text
  /** 어떻게 쟀는지. 면접에서 반드시 물어봅니다. */
  how: Text
}

export type Case = {
  title: Text
  problem: Text
  cause: Text
  /** 검토한 대안과 그중 하나를 고른 이유 */
  decision: Text
  action: Text
  result: Text
  metrics: Metric[]
}

export type Project = {
  /** 주소에 쓰입니다(#projects-아이디). 영문 소문자, 숫자, 하이픈만. */
  id: string
  name: Text
  kind: '회사' | '개인'
  tagline: Text
  period: Text
  team: Text
  role: Text
  stack: Text[]
  links: Link[]
  /** public/ 아래 파일 경로 */
  images: { src: string; alt: string }[]
  /** 세로로 긴 휴대폰 화면이면 'phone' */
  imageShape: 'phone' | 'wide'
  /** 주요 기능. 세 개 안팎으로 짧게. */
  features: string[]
  cases: Case[]
  retrospective: Text
  /** 이력서에 넣을 핵심 서너 줄 이내. []이면 이력서에서 빠집니다. */
  brief: Text[]
}

export type Job = {
  company: Text
  title: Text
  period: Text
  about: Text
  /** 성과 문장. "무엇을 해서 → 무엇이 얼마나 바뀌었다" */
  achievements: Text[]
  /** 이력서에서 이 회사 아래에 넣을 프로젝트 id */
  projects: string[]
  /** 이력서에서 위 프로젝트에 속하지 않는 성과. 세 줄 이내. */
  extra: Text[]
  /** 이직 사유가 아니라, 이 회사에서 맡은 범위의 변화 */
  scope: Text
}

/** 이력서 한 벌에 필요한 내용. 한국어는 content.ts에서 만들고, 영어는 content.en.ts에 있습니다. */
export type ResumeContent = {
  profile: { name: string; role: string; summary: Text[]; total: Text }
  jobs: Omit<Job, 'achievements' | 'scope'>[]
  projects: Pick<Project, 'id' | 'name' | 'period' | 'role' | 'team' | 'stack' | 'links' | 'brief'>[]
  skills: { group: string; items: Text[] }[]
  activities: Content['activities']
  education: Content['education']
  contact: Content['contact']
}

export type Content = {
  profile: {
    name: string
    role: string
    /** 첫 화면 책상 명패의 글자. 적지 않으면 '개발자 이름'으로 새겨집니다. */
    nameplate?: string
    intro: string
    /** 이력서 첫머리에 들어가는 3줄 요약 */
    summary: Text[]
    facts: { label: string; value: Text }[]
  }
  projects: Project[]
  jobs: Job[]
  skills: { group: string; items: { name: Text; evidence: Text }[] }[]
  principles: { title: Text; body: Text }[]
  activities: { title: Text; period: Text; detail: Text }[]
  education: { title: Text; period: Text; detail: Text }[]
  contact: { message: string; email: Text; links: Link[] }
}
