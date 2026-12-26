"""Poster builders. Each function returns a complete animated SVG string.

Visual language: monochrome Y2K techno posters, crossed with a developer's
workspace: terminal prompts, code comments, object literals and git logs.
"""
from datetime import datetime, timezone

from pixel import (BG, INK, arrow, code, fill_path, mono_lines, n, pixel_text, sparkle, svg, text_bitmap, text_width,
                   ticker, wrap)

# Code token opacities: keyword / punctuation / value / comment
KW, PUN, VAL, COM = 1, .45, .85, .5


def header(width, section, title, right, y=34):
    """Shared card header: `✦ 02 / TITLE` on the left, meta on the right, rule underneath."""
    left = f'✦ {section} / {title}'
    return (mono_lines([left], 28, y, 9.5, 0, INK, .9, weight=700)
            + mono_lines([right], width - 28, y, 9.5, 0, INK, .55, 'end')
            + f'<rect x="28" y="{y + 9}" width="{n(width - 56)}" height="1" fill="{INK}" fill-opacity=".25"/>')


def typed(x, y, prompt, command, size=10.5, delay=0, chars_per_sec=14):
    """A terminal line whose command types itself out, then a blinking caret."""
    cw = size * .6
    px_prompt = len(prompt) * cw
    width = len(command) * cw
    dur = max(.4, len(command) / chars_per_sec)
    cid = f'ty{int(x)}x{int(y)}'
    return (code([(prompt, COM)], x, y, size)
            + f'<clipPath id="{cid}"><rect class="type" style="--d:{dur:.2f}s;--n:{len(command)};animation-delay:{delay}s" '
              f'x="{n(x + px_prompt)}" y="{n(y - size)}" width="{n(width + 2)}" height="{n(size * 1.4)}"/></clipPath>'
            + f'<g clip-path="url(#{cid})">{code([(command, KW, 700)], x + px_prompt, y, size)}</g>'
            + f'<rect class="blink" x="{n(x + px_prompt + width + 3)}" y="{n(y - size + 1)}" width="{n(cw)}" height="{n(size)}" fill="{INK}"/>')


TYPE_CSS = '''
.type{transform-box:fill-box;transform-origin:left;animation:type var(--d) steps(var(--n)) both}
@keyframes type{from{transform:scaleX(0)}}
'''


# ───────────────────────────────────────────── HERO ──
def hero(name, tagline_ko, ticker_text):
    W, H = 800, 440
    X0 = 58  # content starts right of the line-number gutter
    body = [header(W, '00', 'README.MD', 'GITHUB.COM/PH-1DNJS · VOL.' + datetime.now(timezone.utc).strftime('%y'))]

    # Editor gutter with line numbers + a "current line" marker that hops down.
    for i in range(18):
        body.append(mono_lines([f'{i + 1:02d}'], 28, 70 + i * 16, 8.5, 0, INK, .28))
    body.append(f'<rect class="cur" x="44" y="61" width="2" height="12" fill="{INK}"/>')

    body.append(typed(X0, 70, '~/una $ ', 'whoami --verbose'))
    body.append(code([('/** ', COM), ('A frontend engineer who turns ideas into real things', COM)], X0, 86, 9.5))
    body.append(code([(' *  ', COM), ('and ships them to the world. create / build / improve.', COM), (' */', COM)], X0, 102, 9.5))
    body.append(code([('// ', COM), (tagline_ko, .9)], X0, 118, 10.5))

    # Title with a glitch layer that only fires for a split second each cycle.
    title = f"I'M {name}"
    body.append(pixel_text('HELLO,', X0, 146, 9, 'outline'))
    body.append(f'<g class="gl1" opacity=".55">{pixel_text(title, X0, 226, 12, "outline")}</g>')
    body.append(f'<g class="gl2">{pixel_text(title, X0, 226, 12)}</g>')
    body.append(f'<rect class="blink" x="{X0 + text_width(title, 12) + 14}" y="226" width="22" height="84" fill="{INK}"/>')

    body.append(code([('const ', KW, 700), ('una', VAL), (' = { ', PUN), ('role', VAL), (': ', PUN), ('"frontend"', KW),
                      (', ', PUN), ('loves', VAL), (': [', PUN), ('"interaction"', KW), (', ', PUN), ('"ux"', KW),
                      ('], ', PUN), ('status', VAL), (': ', PUN), ('"shipping"', KW), (' };', PUN)], X0, 342, 10))

    # Right: pixel X that ripples outward from a spinning diamond star.
    cx, cy, cell, size = 650, 198, 17, 11
    ox, oy = cx - size * cell / 2, cy - size * cell / 2
    for i in range(size):
        for j in {i, size - 1 - i}:
            d = abs(i - size // 2)
            if d < 2:
                continue
            body.append(f'<rect class="rip" style="animation-delay:{d * .12:.2f}s" x="{n(ox + j * cell + 2)}" '
                        f'y="{n(oy + i * cell + 2)}" width="{cell - 4}" height="{cell - 4}" fill="{INK}"/>')
    body.append(f'<rect x="{cx - 26}" y="{cy - 26}" width="52" height="52" fill="none" stroke="{INK}" stroke-width="1.5" '
                f'transform="rotate(45 {cx} {cy})"/>')
    body.append(f'<g class="spin">{sparkle(cx, cy, 24)}</g>')
    body.append(f'<ellipse cx="{cx + 80}" cy="{cy}" rx="24" ry="9" fill="none" stroke="{INK}" stroke-width="1.2" '
                f'transform="rotate(-24 {cx + 80} {cy})"/>')
    body.append(f'<g class="orbit" style="transform-origin:{cx + 80}px {cy}px"><circle cx="{cx + 104}" cy="{cy}" r="3.5" fill="{INK}"/></g>')
    body.append(pixel_text('</>', cx - 80, cy - 7, 2, anchor='middle'))
    for sx, sy, r, delay in ((530, 82, 9, 0), (764, 300, 7, .7), (480, 300, 6, 1.3), (754, 86, 5, 2.0)):
        body.append(f'<g class="tw" style="animation-delay:{delay}s">{sparkle(sx, sy, r)}</g>')
    body.append(arrow(570, 60, 760, extra=' class="nudge"'))

    # Status bar, like the bottom of an editor.
    body.append(code([('● ', KW), ('main', VAL, 700), ('   ✓ build passing   ', COM), ('UTF-8   TSX   LF', COM)], X0, 366, 9))
    fw = text_width('FRONTEND ENGINEER', 1.6)
    body.append(''.join(f'<rect x="{n(W - 28 - fw - 46 + i * 9)}" y="356" width="6" height="11.2" fill="{INK}"/>' for i in range(4)))
    body.append(pixel_text('FRONTEND ENGINEER', W - 28, 356, 1.6, anchor='end'))
    body.append(ticker(388, W, ticker_text))

    css = TYPE_CSS + '''
.gl1{animation:g1 4s steps(1) infinite}
@keyframes g1{0%,88%,100%{transform:translate(0,0);opacity:0}89%{transform:translate(-6px,2px);opacity:.6}92%{transform:translate(5px,-3px);opacity:.6}95%{transform:translate(-2px,0);opacity:.6}}
.gl2{animation:g2 4s steps(1) infinite}
@keyframes g2{0%,88%,100%{transform:none}90%{transform:translateX(4px)}93%{transform:translateX(-3px)}}
.rip{animation:rip 2.2s steps(2) infinite}
@keyframes rip{0%,100%{opacity:1}50%{opacity:.15}}
.orbit{animation:spin 3.2s linear infinite}
.cur{animation:cur 7.2s steps(1) infinite}
@keyframes cur{0%{transform:translateY(0)}12%{transform:translateY(16px)}24%{transform:translateY(32px)}36%{transform:translateY(48px)}50%{transform:translateY(80px)}70%{transform:translateY(160px)}86%{transform:translateY(272px)}}
'''
    return svg(W, H, f"Hi, I'm {name}. {tagline_ko}", ''.join(body), css)


# ───────────────────────────────────────── PROJECTS ──
def _motif_checker(x, y, w, h):
    cell = 20
    out = []
    for r in range(int(h // cell)):
        for c in range(int(w // cell)):
            if (r + c) % 2:
                continue
            out.append(f'<rect class="flip" style="animation-delay:{(c + r) * .09:.2f}s" x="{x + c * cell}" y="{y + r * cell}" '
                       f'width="{cell}" height="{cell}" fill="{INK}"/>')
    out.append(f'<rect x="{x + w / 2 - 34}" y="{y + h / 2 - 34}" width="68" height="68" fill="{BG}" stroke="{INK}" stroke-width="1.5"/>')
    out.append(f'<g class="tw">{sparkle(x + w / 2, y + h / 2, 22)}</g>')
    return ''.join(out)


def _motif_cross(x, y, w, h):
    cx, cy = x + w / 2, y + h / 2
    out, cell, size = [], 14, 11
    ox, oy = cx - size * cell / 2, cy - size * cell / 2
    for i in range(size):
        for j in {i, size - 1 - i}:
            d = abs(i - size // 2)
            if d < 2:
                continue
            out.append(f'<rect class="rip" style="animation-delay:{d * .14:.2f}s" x="{n(ox + j * cell + 2)}" y="{n(oy + i * cell + 2)}" '
                       f'width="{cell - 4}" height="{cell - 4}" fill="{INK}"/>')
    for k in range(4):
        out.append(f'<path d="M{cx} {cy - 44}V{cy - 68}" stroke="{INK}" stroke-width="1.2" transform="rotate({k * 90 + 45} {cx} {cy})"/>')
    out.append(f'<rect x="{cx - 24}" y="{cy - 24}" width="48" height="48" fill="{BG}" stroke="{INK}" stroke-width="1.5" transform="rotate(45 {cx} {cy})"/>')
    out.append(f'<g class="spin">{sparkle(cx, cy, 20)}</g>')
    out.append(f'<circle cx="{x + w - 16}" cy="{y + 14}" r="9" fill="none" stroke="{INK}" stroke-width="1.4"/>')
    return ''.join(out)


def _motif_eyes(x, y, w, h):
    cy = y + h / 2
    out = []
    for ex in (x + w / 2 - 50, x + w / 2 + 50):
        out.append(f'<g class="lid" style="transform-origin:{n(ex)}px {n(cy)}px">'
                   f'<ellipse cx="{n(ex)}" cy="{n(cy)}" rx="44" ry="66" fill="{BG}" stroke="{INK}" stroke-width="2"/>'
                   f'<ellipse cx="{n(ex)}" cy="{n(cy)}" rx="30" ry="50" fill="none" stroke="{INK}" stroke-width="1" stroke-opacity=".5"/>'
                   f'<g class="look"><ellipse cx="{n(ex)}" cy="{n(cy)}" rx="15" ry="24" fill="{INK}"/>'
                   f'<rect x="{n(ex - 7)}" y="{n(cy - 14)}" width="6" height="6" fill="{BG}"/></g></g>')
    out.append(f'<g class="tw">{sparkle(x + 14, y + 16, 9)}</g>')
    out.append(f'<g class="tw" style="animation-delay:1.2s">{sparkle(x + w - 14, y + h - 14, 7)}</g>')
    return ''.join(out)


MOTIFS = (_motif_checker, _motif_cross, _motif_eyes)

PROJECT_CSS = '''
.flip{animation:flip 3s steps(1) infinite}
@keyframes flip{0%,49%,64%,100%{opacity:1}50%,63%{opacity:0}}
.rip{animation:rip 2.2s steps(2) infinite}
@keyframes rip{0%,100%{opacity:1}50%{opacity:.15}}
.look{animation:look 6s steps(1) infinite}
@keyframes look{0%,100%{transform:none}20%{transform:translate(12px,-6px)}45%{transform:translate(-12px,4px)}70%{transform:translate(0,16px)}}
.lid{animation:lid 6s ease-in-out infinite}
@keyframes lid{0%,46%,52%,100%{transform:scaleY(1)}49%{transform:scaleY(.06)}}
.go{animation:nudge 1.4s steps(3) infinite}
.fresh{transform-origin:left;animation:fresh 2.4s cubic-bezier(.2,.8,.2,1) both}
@keyframes fresh{from{transform:scaleX(0)}}
'''


ROW_GAP = 12  # px between cards in the project row (in 800px-wide card units)


def row_inset(index, total):
    """Transparent margins so `total` cards at 1/total width each sit flush with full-width cards."""
    per = ROW_GAP * (total - 1) / total
    left = (index - 1) * ROW_GAP / total
    return left, per - left


def project(repo, index, total):
    total = max(total, 1)
    H = 460
    W = round(800 / total - ROW_GAP * (total - 1) / total, 2)  # visible card width
    name = repo['name']
    pushed = repo.get('pushed_at') or ''
    try:
        age = (datetime.now(timezone.utc) - datetime.fromisoformat(pushed.replace('Z', '+00:00'))).days
    except ValueError:
        age = 999
    body = [header(W, f'02.{index}', name.upper(), f'{index}/{total}')]
    desc = repo.get('description') or 'A new experiment in progress.'
    # Width budget: card padding (2 x 28) + the 3-char `// ` prefix + a little slack for CJK fallback fonts.
    for i, line in enumerate(wrap(desc, (W - 56 - 3 * 5.7 - 10) / 9.5, 3)):
        body.append(code([('// ' if i == 0 else '   ', COM), (line, .75)], 28, 62 + i * 13.5, 9.5))

    body.append(MOTIFS[(index - 1) % len(MOTIFS)]((W - 200) / 2, 112, 200, 150))

    # Name is vertically centered in a fixed band so the rows below align across cards.
    px = min(5.5, (W - 56) / max(text_width(name, 1), 1))
    body.append(pixel_text(name, 28, 300 - 3.5 * px, px, 'outline'))
    ny = 346
    lang = repo.get('language') or 'Mixed'
    stars, forks = repo.get('stargazers_count', 0), repo.get('forks_count', 0)
    body.append(code([('{ ', PUN), ('lang', VAL), (': ', PUN), (f'"{lang}"', KW, 700), (',', PUN)], 28, ny, 9.5))
    body.append(code([('  stars', VAL), (': ', PUN), (str(stars), KW, 700), (', ', PUN), ('forks', VAL), (': ', PUN),
                      (str(forks), KW, 700), (',', PUN)], 28, ny + 14, 9.5))
    body.append(code([('  pushed', VAL), (': ', PUN), (f'"{pushed[:10].replace("-", ".")}"', KW, 700), (' }', PUN)], 28, ny + 28, 9.5))
    # Freshness meter: full when pushed today, empty after ~90 days.
    fresh = max(.04, 1 - min(age, 90) / 90)
    by = ny + 40
    body.append(f'<rect x="28" y="{n(by)}" width="{n(W - 56)}" height="8" fill="none" stroke="{INK}" stroke-opacity=".45"/>')
    body.append(f'<rect class="fresh" x="30" y="{n(by + 2)}" width="{n((W - 60) * fresh)}" height="4" fill="{INK}"/>')
    body.append(f'<rect x="20" y="{H - 46}" width="{n(W - 40)}" height="24" fill="{INK}"/>')
    body.append(mono_lines([f'$ cd {name}'], 28, H - 30, 9.5, 0, BG, 1, weight=700))
    body.append(f'<g class="go">{arrow(W - 70, H - 34, W - 34, BG, 2)}</g>')
    # Transparent top margin: revealed right under its teaser, it keeps the 16px card rhythm.
    return svg(W, H, f'{name} — {desc}', ''.join(body), PROJECT_CSS, row_inset(index, total), top=CARD_GAP)


TEASER_H = 160  # shared height of the folded (summary) cards
CARD_GAP = 16  # transparent top margin on cards revealed under a teaser = gap between all cards


def projects_teaser(repos):
    """Compact, always-visible project index. In the README it is the <summary> of a <details>,
    so clicking the card expands the full project posters below it."""
    W, H = 800, TEASER_H
    count = len(repos)
    body = [header(W, '02', 'PROJECTS', f'$ LS ~/PROJECTS · {count} REPOS · CLICK TO EXPAND')]
    col = (W - 56) / max(count, 1)
    for i, repo in enumerate(repos):
        x = 28 + i * col
        if i:
            body.append(f'<rect x="{n(x - 14)}" y="60" width="1" height="72" fill="{INK}" fill-opacity=".2"/>')
        name = repo['name']
        px = min(3.0, (col - 30) / max(text_width(name, 1), 1))
        body.append(code([(f'02.{i + 1}', COM)], x, 66, 9))
        body.append(pixel_text(name, x, 76, px, 'outline'))
        lang = repo.get('language') or 'Mixed'
        pushed = (repo.get('pushed_at') or '')[:10].replace('-', '.')
        body.append(code([(lang, KW, 700), ('  ·  ', PUN), (pushed, COM)], x, 116, 9.5))
        desc = repo.get('description') or 'A new experiment in progress.'
        body.append(code([('// ', COM), (wrap(desc, (col - 30 - 17) / 9.5, 1)[0], .65)], x, 132, 9.5))
    css = ''
    names = ', '.join(r['name'] for r in repos)
    return svg(W, H, f'프로젝트 {count}개: {names} — 클릭하면 펼쳐집니다', ''.join(body), css)


# ─────────────────────────────────────────── INUNA ──
# The only colored section of the profile: Inuna's own brand gradient.
BRAND = ('#f375b4', '#b386f7', '#708efc')
HEART = ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....']


def _brand_defs():
    a, b, c = BRAND
    return (f'<defs><linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">'
            f'<stop offset="0" stop-color="{a}"/><stop offset=".5" stop-color="{b}"/><stop offset="1" stop-color="{c}"/></linearGradient>'
            f'<linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/>'
            f'<stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>')


def launch_status(launch, today):
    """('D-12', 'LAUNCH 2026.12.16', False) before launch; ('LIVE', 'NOW LIVE ON IOS', True) after.

    After launch the badge is static on purpose: a daily D+N counter would force a
    commit (and a Pages build) every day just to bump one number."""
    days = (today - launch).days
    if days < 0:
        return f'D{days}', f'LAUNCH {launch:%Y.%m.%d}', False
    return 'LIVE', 'NOW LIVE ON IOS', True


def inuna(app, screens, launch, today, store_label):
    """Featured-release poster: brand-colored title, features with live icons, phone carousel."""
    W, H = 800, 624
    dday, status, live = launch_status(launch, today)
    body = [_brand_defs(), header(W, '01.1', 'INUNA', f'IOS · {status}')]
    body.append(f'<rect x="28" y="43" width="{W - 56}" height="2" fill="url(#brand)"/>')

    body.append(typed(28, 74, '~/inuna $ ', 'git tag v1.0.0 && ship --prod', 10.5))

    # Brand-gradient pixel title with a light sweep clipped to the letters.
    px, tx, ty = 14, 28, 94
    d = fill_path(text_bitmap('INUNA'), tx, ty, px)
    body.append(f'<clipPath id="title"><path d="{d}"/></clipPath>')
    body.append(f'<path d="{d}" fill="url(#brand)"/>')
    body.append(f'<g clip-path="url(#title)"><rect class="shine" x="{tx - 120}" y="{ty}" width="110" height="{7 * px}" fill="url(#shine)" transform="skewX(-20)"/></g>')
    body.append(f'<g class="tw">{sparkle(tx + text_width("INUNA", px) + 22, ty + 10, 10, BRAND[0])}</g>')
    body.append(f'<g class="tw" style="animation-delay:1.1s">{sparkle(tx + text_width("INUNA", px) + 40, ty + 44, 6, BRAND[2])}</g>')

    body.append(code([(app['tagline'], 1, 700)], 28, 224, 15))
    body.append(pixel_text(app['slogan'], 28, 236, 1.6, color=BRAND[1]))
    for i, line in enumerate(wrap(app['summary'], 44, 2)):
        body.append(code([('// ' if i == 0 else '   ', COM), (line, .7)], 28, 272 + i * 15, 10))

    # Features, each with a tiny animated pixel icon.
    fy = 318
    for k, (title, desc) in enumerate(app['features']):
        y = fy + k * 54
        body.append(f'<rect x="28.5" y="{y + .5}" width="39" height="39" fill="none" stroke="{INK}" stroke-opacity=".35"/>')
        if k == 0:  # waveform: dubbing with your own voice
            for b in range(6):
                body.append(f'<rect class="wave" style="animation-delay:{b * .13:.2f}s" x="{34 + b * 5}" y="{y + 8}" width="3" height="24" fill="url(#brand)"/>')
        elif k == 1:  # duet: roles A and B take turns
            body.append(f'<g class="ra">{pixel_text("A", 33, y + 9, 2, color=BRAND[0])}</g>')
            body.append(f'<g class="rb">{pixel_text("B", 51, y + 17, 2, color=BRAND[2])}</g>')
            body.append(f'<path d="M45 {y + 30}l6-6" stroke="{INK}" stroke-opacity=".5"/>')
        else:  # feed: a heart that beats
            # 9x8 heart at 2.8px = 25.2x22.4, centered in the 39px box; still fits at the 1.18x beat.
            body.append(f'<g class="beat"><path d="{fill_path(HEART, 28.5 + (39 - 25.2) / 2, y + .5 + (39 - 22.4) / 2, 2.8)}" fill="url(#brand)"/></g>')
        body.append(code([(f'{k + 1:02d}  ', COM), (title, 1, 700)], 80, y + 14, 12))
        for i, line in enumerate(wrap(desc, 39, 2)):
            body.append(code([(line, .6)], 80, y + 30 + i * 13, 9.5))

    # Launch badge: counts down until launch day, then switches to "live".
    by = 488
    body.append(f'<rect x="28" y="{by}" width="304" height="40" fill="url(#brand)"/>')
    body.append(pixel_text(dday, 40, by + 9, 3.2, color=BG))
    dx = 40 + text_width(dday, 3.2) + 16
    body.append(f'<circle class="blink" cx="{dx + 3}" cy="{by + 20}" r="3.5" fill="{BG}"/>')
    body.append(mono_lines([status], dx + 14, by + 24, 10.5, 0, BG, 1, weight=700))

    # Phone with a pixel-dissolve screenshot carousel.
    phx, phy, pw, ph = 560, 64, 200, 416
    sx, sy, sw, sh = phx + 8, phy + 8, pw - 16, ph - 16
    period = 3.2
    body.append(f'<rect x="{phx - 10}" y="{phy - 10}" width="{pw + 20}" height="{ph + 20}" rx="38" fill="none" stroke="url(#brand)" stroke-width="1.5" stroke-dasharray="4 6" class="march"/>')
    body.append(f'<rect x="{phx}" y="{phy}" width="{pw}" height="{ph}" rx="30" fill="#000" stroke="{INK}" stroke-width="2"/>')
    body.append(f'<clipPath id="screen"><rect x="{sx}" y="{sy}" width="{sw}" height="{sh}" rx="23"/></clipPath>')
    shots = []
    for i, uri in enumerate(screens):
        shots.append(f'<image class="shot" style="animation-delay:{i * period - len(screens) * period:.2f}s" href="{uri}" '
                     f'x="{sx}" y="{sy}" width="{sw}" height="{sh}" preserveAspectRatio="xMidYMid slice"/>')
    blocks, cw, chh = [], sw / 8, sh / 16
    for r in range(16):
        for c in range(8):
            jitter = ((r * 7 + c * 13) % 11) / 11 * .35
            blocks.append(f'<rect class="dis" style="animation-delay:{jitter - period:.2f}s" x="{n(sx + c * cw)}" y="{n(sy + r * chh)}" '
                          f'width="{n(cw + .5)}" height="{n(chh + .5)}" fill="{BG}"/>')
    body.append(f'<g clip-path="url(#screen)">{"".join(shots)}{"".join(blocks)}</g>')
    body.append(f'<rect x="{phx + pw / 2 - 30}" y="{phy + 16}" width="60" height="16" rx="8" fill="#000"/>')
    for i in range(len(screens)):
        body.append(f'<rect class="dot" style="animation-delay:{i * period - len(screens) * period:.2f}s" x="{phx + pw / 2 - 26 + i * 20}" y="{phy + ph + 22}" width="12" height="4" fill="url(#brand)"/>')
    body.append(mono_lines([f'{len(screens):02d} SCREENS · AUTO PLAY'], phx + pw / 2, phy + ph + 44, 9, 0, INK, .55, 'middle'))

    cycle = len(screens) * period
    on = 100 / len(screens)
    css = TYPE_CSS + f'''
.shine{{animation:shine 3.6s ease-in-out infinite}}
@keyframes shine{{0%{{transform:skewX(-20deg) translateX(0)}}60%,100%{{transform:skewX(-20deg) translateX(560px)}}}}
.wave{{transform-box:fill-box;transform-origin:center;animation:wave 1s ease-in-out infinite}}
@keyframes wave{{0%,100%{{transform:scaleY(.25)}}50%{{transform:scaleY(1)}}}}
.ra{{animation:ra 1.6s steps(1) infinite}}.rb{{animation:ra 1.6s steps(1) .8s infinite}}
@keyframes ra{{50%{{opacity:.15}}}}
.beat{{transform-box:fill-box;transform-origin:center;animation:beat 1.2s ease-in-out infinite}}
@keyframes beat{{0%,40%,100%{{transform:scale(1)}}20%{{transform:scale(1.18)}}}}
.shot{{opacity:0;animation:shot {cycle}s steps(1) infinite}}
@keyframes shot{{0%,{on:.2f}%{{opacity:1}}{on + .01:.2f}%,100%{{opacity:0}}}}
.dot{{opacity:.25;animation:shot {cycle}s steps(1) infinite}}
.dis{{opacity:0;animation:dis {period}s steps(1) infinite}}
@keyframes dis{{0%,88%{{opacity:0}}90%,97%{{opacity:1}}98%,100%{{opacity:0}}}}
.march{{animation:march 1.2s linear infinite}}
.go{{animation:nudge 1.2s steps(3) infinite}}
@keyframes march{{to{{stroke-dashoffset:-20}}}}
'''
    # Store CTA built into the card (the whole card links to the App Store).
    cy = H - 62
    verb = 'DOWNLOAD ON IOS' if live else 'PRE-ORDER ON IOS'
    body.append(f'<rect x="20" y="{cy}" width="{W - 40}" height="40" fill="url(#brand)"/>')
    body.append(code([('$ ', .6), ('open ', 1, 700), (store_label, .9)], 36, cy + 25, 11, color=BG))
    body.append(pixel_text(verb, W - 96, cy + 13, 2, anchor='end', color=BG))
    body.append(f'<g class="go">{arrow(W - 82, cy + 20, W - 40, BG, 2.5)}</g>')

    label = f'Inuna — {app["summary"]} ({status}) · {verb}'
    # Transparent top margin: revealed right under its teaser, it keeps the 16px card rhythm.
    return svg(W, H, label, ''.join(body), css, top=CARD_GAP)


def inuna_teaser(app, launch, today):
    """Folded Inuna card (the <summary>): brand title, tagline, features and the D-day badge."""
    W, H = 800, TEASER_H
    dday, status, live = launch_status(launch, today)
    body = [_brand_defs(), header(W, '01', 'FEATURED RELEASE', f'IOS · {status} · CLICK TO EXPAND')]
    body.append(f'<rect x="28" y="43" width="{W - 56}" height="2" fill="url(#brand)"/>')

    px, tx, ty = 5, 28, 62
    d = fill_path(text_bitmap('INUNA'), tx, ty, px)
    body.append(f'<clipPath id="tt"><path d="{d}"/></clipPath><path d="{d}" fill="url(#brand)"/>')
    body.append(f'<g clip-path="url(#tt)"><rect class="shine" x="{tx - 60}" y="{ty}" width="50" height="{7 * px}" fill="url(#shine)" transform="skewX(-20)"/></g>')
    body.append(f'<g class="tw">{sparkle(tx + text_width("INUNA", px) + 14, ty + 6, 6, BRAND[0])}</g>')
    body.append(code([(app['tagline'], 1, 700)], 28, 118, 12))
    body.append(code([('// ', COM), (app['slogan'].lower(), .6)], 28, 136, 9.5))

    fx = 300
    for k, (title, _) in enumerate(app['features']):
        y = 72 + k * 22
        body.append(f'<rect x="{fx}" y="{y - 9}" width="10" height="10" fill="url(#brand)" class="pulse" style="animation-delay:{k * .4}s"/>')
        body.append(code([(f'{k + 1:02d}  ', COM), (title, .95, 700)], fx + 18, y, 11))

    bx, bw = W - 28 - 176, 176
    body.append(f'<rect x="{bx}" y="60" width="{bw}" height="76" fill="url(#brand)"/>')
    body.append(pixel_text(dday, bx + bw / 2, 72, 4, anchor='middle', color=BG))
    body.append(f'<circle class="blink" cx="{bx + 22}" cy="{122}" r="3" fill="{BG}"/>')
    body.append(mono_lines([status], bx + 32, 126, 9.5, 0, BG, 1, weight=700))
    css = TYPE_CSS + """.shine{animation:shine 3.6s ease-in-out infinite}
@keyframes shine{0%{transform:skewX(-20deg) translateX(0)}60%,100%{transform:skewX(-20deg) translateX(260px)}}
.pulse{animation:pulse 1.2s steps(1) infinite}
@keyframes pulse{50%{opacity:.25}}"""
    return svg(W, H, f'Inuna — {app["tagline"]} ({status}). 클릭하면 펼쳐집니다', ''.join(body), css)


# ─────────────────────────────────────── LANGUAGES ──
EXT = {'TypeScript': '.ts', 'JavaScript': '.js', 'Python': '.py', 'CSS': '.css', 'SCSS': '.scss', 'HTML': '.html',
       'Java': '.java', 'C#': '.cs', 'Kotlin': '.kt', 'Swift': '.swift', 'Shell': '.sh', 'Dart': '.dart', 'Go': '.go',
       'Rust': '.rs', 'C': '.c', 'C++': '.cpp', 'Vue': '.vue', 'Svelte': '.svelte', 'MDX': '.mdx', 'Objective-C': '.m',
       'Ruby': '.rb', 'PHP': '.php', 'ShaderLab': '.shader', 'HLSL': '.hlsl', 'ASP.NET': '.aspx',
       'Jupyter Notebook': '.ipynb', 'Dockerfile': 'docker'}


def languages(counter):
    items = counter.most_common()
    top = items[:6]
    if len(items) > 6:
        top[-1] = ('Others', sum(v for _, v in items[5:]))
    total = sum(counter.values()) or 1
    W = 800
    H = 120 + len(top) * 34
    body = [header(W, '03', 'LANGUAGES', '$ LINGUIST --BREAKDOWN · BY BYTES')]
    body.append(pixel_text('STACK OVERVIEW', 28, 62, 2.4))
    body.append(code([('// ', COM), (f'{total / 1024:,.0f} KB of code, measured nightly', COM)], W - 28, 76, 9.5, 'end'))
    blocks, bx = 36, 228
    for row, (lang, amount) in enumerate(top):
        y = 104 + row * 34
        pct = amount / total * 100
        filled = max(1, round(pct / 100 * blocks))
        body.append(code([(EXT.get(lang, '.*').ljust(7), COM), (lang.upper(), KW, 700)], 28, y + 12, 11))
        for b in range(blocks):
            x = bx + b * 13
            if b < filled:
                cls = 'bk last' if b == filled - 1 else 'bk'
                body.append(f'<rect class="{cls}" style="animation-delay:{row * .12 + b * .035:.2f}s" x="{x}" y="{y}" width="10" height="14" fill="{INK}"/>')
            else:
                body.append(f'<rect x="{x + .5}" y="{y + .5}" width="9" height="13" fill="none" stroke="{INK}" stroke-opacity=".18"/>')
        body.append(pixel_text(f'{pct:.1f}%', W - 28, y + 1, 1.8, anchor='end'))
    css = '''.bk{animation:bk .4s steps(1) both}
@keyframes bk{from{opacity:0}}
.last{animation:bk .4s steps(1) both,blink 1.1s steps(1) 2.5s infinite}'''
    label = ', '.join(f'{k} {v / total * 100:.1f}%' for k, v in top)
    return svg(W, H, f'언어별 코드 비율: {label}', ''.join(body), css)


# ──────────────────────────────────────── ACTIVITY ──
LEVELS = {'NONE': 0, 'FIRST_QUARTILE': 1, 'SECOND_QUARTILE': 2, 'THIRD_QUARTILE': 3, 'FOURTH_QUARTILE': 4}
SHADES = (.22, .48, .74, 1)


def activity(public_count, contributions, weeks):
    W = 800
    H = 300 if weeks else 150
    body = [header(W, '04', 'ACTIVITY', '$ GIT LOG --SINCE=1.YEAR')]
    stats = ((f'{public_count}', 'repos.length', '포크 포함 공개 저장소'),
             (f'{contributions}', 'contributions.total', '커밋 · 이슈 · PR · 리뷰 합계'))
    for k, (value, key, ko) in enumerate(stats):
        x = 28 + k * 384
        shown = value.replace('—', '--')
        body.append(f'<g class="pop" style="animation-delay:{k * .25}s">{pixel_text(shown, x, 66, 9)}</g>')
        vx = x + text_width(shown, 9) + 18
        body.append(code([(key, KW, 700)], vx, 86, 10.5))
        body.append(code([('// ', COM), (ko, .6)], vx, 104, 10.5))
        body.append(f'<g class="tw" style="animation-delay:{k}s">{sparkle(vx + 6, 66, 5)}</g>')
    if weeks:
        cell, gap = 11, 3
        weeks = weeks[-53:]
        gx = (W - len(weeks) * (cell + gap) + gap) / 2
        gy = 172
        body.append(code([('contributions', VAL), ('.', PUN), ('heatmap', KW, 700), ('()', PUN)], 28, gy - 18, 9.5))
        lx = W - 28 - 5 * 14 - 30
        body.append(mono_lines(['less'], lx - 6, gy - 18, 9, 0, INK, .5, 'end'))
        for i in range(5):
            if i:
                body.append(f'<rect x="{lx + i * 14}" y="{gy - 27}" width="11" height="11" fill="{INK}" fill-opacity="{SHADES[i - 1]}"/>')
            else:
                body.append(f'<rect x="{lx + .5}" y="{gy - 26.5}" width="10" height="10" fill="none" stroke="{INK}" stroke-opacity=".3"/>')
        body.append(mono_lines(['more'], lx + 5 * 14 + 2, gy - 18, 9, 0, INK, .5))
        cells = []
        for wi, week in enumerate(weeks):
            for day in week:
                row = (datetime.fromisoformat(day['date']).weekday() + 1) % 7
                lv = LEVELS.get(day.get('contributionLevel'), 0)
                x, y = gx + wi * (cell + gap), gy + row * (cell + gap)
                if lv:
                    cells.append(f'<rect x="{n(x)}" y="{y}" width="{cell}" height="{cell}" fill="{INK}" fill-opacity="{SHADES[lv - 1]}"/>')
                else:
                    cells.append(f'<rect x="{n(x + .5)}" y="{y + .5}" width="{cell - 1}" height="{cell - 1}" fill="none" stroke="{INK}" stroke-opacity=".14"/>')
        body.append(''.join(cells))
        span = len(weeks) * (cell + gap)
        body.append(f'<rect class="sweep" style="--w:{n(span)}px" x="{n(gx - 4)}" y="{gy - 6}" width="{cell + 8}" height="{7 * (cell + gap) + 8}" '
                    f'fill="none" stroke="{INK}" stroke-width="1.5"/>')
    css = '''.pop{animation:pop .9s steps(5) both}
@keyframes pop{from{opacity:0;transform:translateY(8px)}}
.sweep{animation:sweep 9s steps(53) infinite}
@keyframes sweep{to{transform:translateX(var(--w))}}'''
    return svg(W, H, f'공개 저장소 {public_count}개, 최근 1년간 활동 {contributions}건', ''.join(body), css)


def footer(text):
    W, H = 800, 64
    return svg(W, H, text, ticker(17, W, text), '')
