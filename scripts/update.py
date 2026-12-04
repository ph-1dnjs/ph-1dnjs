import base64
import json
import os
import sys
import urllib.request
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

import posters
from pixel import esc

OWNER = 'ph-1dnjs'
NAME = 'UNA'
TAGLINE = '생각을 현실로 만들고, 그 결과를 세상에 보여주는 것을 좋아합니다.'
FEATURED = ('checkly', 'doxen', 'auto-qa', 'interacta')
TICKER = '(HEAD -> main) feat: turn ideas into real things  ///  npm run create && npm run build && npm run improve  ///  git push origin future'
FOOTER = 'DESIGNED TO BUILD, LEARN & KEEP MOVING  ///  PROCESS EXITED WITH CODE 0  ///  SEE YOU IN THE NEXT COMMIT'
KST = timezone(timedelta(hours=9))
INUNA = {
    'url': 'https://apps.apple.com/kr/app/inuna/id6828375224',
    'launch': date(2026, 12, 16),  # official launch date; the poster counts down / up from it
    'tagline': '우리의 소중한 순간을 나누세요',
    'slogan': 'STORIES, TOGETHER',
    'summary': '인우나는 내 목소리로 영상과 텍스트를 더빙하고, 일상과 작품을 함께 나누는 소셜 앱입니다.',
    'features': (
        ('나만의 목소리 더빙', '직접 녹음하거나 내 목소리로 만든 AI 음성을 활용해 영상과 텍스트를 더빙해요.'),
        ('함께 더빙', '다른 사람과 역할을 나눠 하나의 장면을 완성해요.'),
        ('일상과 작품 공유', '완성한 더빙과 사진·영상을 피드와 스토리에 올리고, 좋아요와 댓글로 소통해요.'),
    ),
}
TOKEN = os.environ.get('GITHUB_TOKEN', '')
PRIVATE_TOKEN = os.environ.get('PROFILE_PRIVATE_TOKEN', '')
ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'assets'


def request(url, token=TOKEN, data=None):
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'profile-readme'}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    if data is not None:
        headers['Content-Type'] = 'application/json'
        data = json.dumps(data).encode()
    with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=headers), timeout=30) as response:
        return json.load(response)


def get_repositories():
    repos = []
    for page in range(1, 100):
        result = request(f'https://api.github.com/users/{OWNER}/repos?type=owner&per_page=100&page={page}')
        repos.extend(result)
        if len(result) < 100:
            return repos
    raise RuntimeError('Repository pagination limit reached')


def contribution_data():
    """Returns (yearly total or None, calendar weeks or None). Never fails the run."""
    query = '''query($login:String!){user(login:$login){contributionsCollection{
      totalCommitContributions totalIssueContributions totalPullRequestContributions totalPullRequestReviewContributions
      contributionCalendar{totalContributions weeks{contributionDays{date contributionLevel}}}}}}'''
    for token in (PRIVATE_TOKEN, TOKEN):
        if not token:
            continue
        try:
            data = request('https://api.github.com/graphql', token, {'query': query, 'variables': {'login': OWNER}})
            if data.get('errors'):
                continue
            c = data['data']['user']['contributionsCollection']
            calendar = c.pop('contributionCalendar')
            weeks = [w['contributionDays'] for w in calendar['weeks']]
            # With the private token we can count private work too; otherwise use the public calendar total.
            total = sum(c.values()) if token == PRIVATE_TOKEN else calendar['totalContributions']
            return total, weeks
        except Exception as error:  # noqa: BLE001 - metrics are optional
            print(f'contribution query failed: {error}', file=sys.stderr)
    return None, None


def write(name, content):
    (ASSETS / name).write_text(content, encoding='utf-8')


def render_static():
    """Assets that need no network: hero, inuna, footer."""
    ASSETS.mkdir(exist_ok=True)
    write('hero.svg', posters.hero(NAME, TAGLINE, TICKER))
    today = datetime.now(KST).date()
    screens = [f'data:image/jpeg;base64,{base64.b64encode(f.read_bytes()).decode()}'
               for f in sorted((ASSETS / 'inuna').glob('screen-*.jpg'))]
    write('inuna.svg', posters.inuna(INUNA, screens, INUNA['launch'], today, 'apps.apple.com/kr/app/inuna'))
    write('inuna-teaser.svg', posters.inuna_teaser(INUNA, INUNA['launch'], today))
    for stale in ('inuna-preview.svg', 'inuna-cta.svg'):
        (ASSETS / stale).unlink(missing_ok=True)
    write('footer.svg', posters.footer(FOOTER))


def fold(anchor, teaser_src, teaser_alt, content):
    """A <details> whose <summary> is a teaser card: clicking the card opens/closes `content`.

    GitHub wraps every bare <img> in a link to the image file, and inside a <summary> that link
    swallows the click. GitHub strips an empty <a>, but keeps a named anchor (<a name>) and then
    leaves the image unlinked, so the click reaches the <summary> and toggles the section.
    (Verified against GitHub's own README renderer.) The name doubles as a #anchor.
    """
    return (f'<details>\n<summary><a name="{anchor}"><img src="{teaser_src}" alt="{esc(teaser_alt)}" width="100%" /></a></summary>\n\n'
            f'{content}\n\n</details>')


def readme(featured, public_count, activity_value):
    """Every card is an explicit <p> (or a <details>), so GitHub puts the same 16px gap after each.
    GitHub does not wrap raw HTML images in paragraphs on its own, so the <p> must be explicit.

    The project cards sit on one line with no whitespace between the links: each image is
    exactly 1/N wide and carries its own transparent gutter, so the row's outer edges line up
    with the full-width cards above and below.
    """
    share = f'{100 / max(len(featured), 1):.2f}'.rstrip('0').rstrip('.')
    projects = ''.join(
        f'<a href="{esc(r["html_url"])}"><img src="assets/project-{i}.svg" alt="{esc(r["name"])}: '
        f'{esc(r.get("description") or "")}" width="{share}%" /></a>'
        for i, r in enumerate(featured, 1)) or '표시할 공개 프로젝트가 없습니다.'
    features = ' / '.join(f'{t}: {d}' for t, d in INUNA['features'])
    cards = [
        f'<p><img src="assets/hero.svg" alt="Hi, I\'m Una. {TAGLINE}" width="100%" /></p>',
        fold('inuna', 'assets/inuna-teaser.svg', f'Inuna — {INUNA["tagline"]} (클릭해서 펼치기)',
             f'<a href="{INUNA["url"]}"><img src="assets/inuna.svg" alt="Inuna (App Store) — {esc(INUNA["summary"])} {esc(features)}" width="100%" /></a>'),
        fold('projects', 'assets/projects.svg', f'프로젝트 {len(featured)}개 (클릭해서 펼치기)', projects) if featured else projects,
        '<p><img src="assets/languages.svg" alt="공개 원본 저장소의 언어별 코드 비율" width="100%" /></p>',
        f'<p><img src="assets/activity.svg" alt="공개 저장소 {public_count}개, 최근 1년간 활동 {activity_value}건" width="100%" /></p>',
        '<p><img src="assets/footer.svg" alt="Designed to build, learn &amp; keep moving" width="100%" /></p>',
    ]
    return '<div align="center">\n\n' + '\n\n'.join(cards) + '\n\n</div>\n'


def main():
    render_static()
    if '--static-only' in sys.argv:
        return
    repos = get_repositories()
    public = [r for r in repos if not r['private']]
    originals = [r for r in public if not r['fork'] and not r['archived']]
    by_name = {r['name']: r for r in originals}
    featured = [by_name[name] for name in FEATURED if name in by_name][:3]

    languages = Counter()
    for repo in originals:
        languages.update(request(repo['languages_url']))
    if not languages:
        raise RuntimeError('No language data available')
    write('languages.svg', posters.languages(languages))

    for index, repo in enumerate(featured, 1):
        write(f'project-{index}.svg', posters.project(repo, index, len(featured)))
    for index in range(len(featured) + 1, 4):
        (ASSETS / f'project-{index}.svg').unlink(missing_ok=True)
    if featured:
        write('projects.svg', posters.projects_teaser(featured))

    total, weeks = contribution_data()
    activity_value = str(total) if total is not None else '—'
    write('activity.svg', posters.activity(len(public), activity_value, weeks))
    (ROOT / 'README.md').write_text(readme(featured, len(public), activity_value), encoding='utf-8')


if __name__ == '__main__':
    main()
