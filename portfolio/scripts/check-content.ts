// 채우지 않은 자리와 잘못된 값을 찾습니다. --strict면 하나라도 있을 때 실패합니다(배포용).
import { existsSync } from 'node:fs'
import { content } from '../src/content.ts'
import { isTodo } from '../src/types.ts'

const todos: string[] = []
const errors: string[] = []

const walk = (value: unknown, path: string): void => {
  if (isTodo(value)) todos.push(`${path}\n      ${value.todo}`)
  else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`))
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k)
}
walk(content, '')

const ids = content.projects.map((p) => p.id)
for (const [i, p] of content.projects.entries()) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) errors.push(`projects[${i}].id "${p.id}": 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다.`)
  if (ids.indexOf(p.id) !== i) errors.push(`projects[${i}].id "${p.id}": 다른 프로젝트와 겹칩니다.`)
  for (const img of p.images)
    if (!existsSync(new URL(`../public/${img.src}`, import.meta.url))) errors.push(`projects[${i}].images: public/${img.src} 파일이 없습니다.`)
}

for (const j of content.jobs)
  for (const id of j.projects) if (!ids.includes(id)) errors.push(`jobs의 projects "${id}": 그런 프로젝트 id가 없습니다.`)

if (todos.length) console.log(`채울 곳 ${todos.length}개\n\n  - ${todos.join('\n  - ')}\n`)
if (errors.length) console.error(`오류 ${errors.length}개\n\n  - ${errors.join('\n  - ')}\n`)
if (!todos.length && !errors.length) console.log('모두 채웠습니다. 배포할 수 있습니다.')
if (errors.length || (process.argv.includes('--strict') && todos.length)) process.exitCode = 1
