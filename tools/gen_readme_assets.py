"""Images for the GitHub profile README (github.com/wafvocal), in the site's own look, each in a dark and a light
version: a dot-matrix header, one card per project with its key result, and the Build log heatmap.
Written to readme/ and served from the site, so the README always shows the latest (the nightly job reruns this).
Run: python gen_readme_assets.py   (reads index.html for the heatmap)"""
import html, os, re
E = html.escape
OUT = "readme"
THEMES = {
    "dark": dict(paper="#121314", surface="#1a1b1d", ink="#ecebe8", ink2="#c9c8c4", muted="#9a9995", line="#2a2b2e", line2="#4a4b50", accent="#6aa5f2", hi="#f47230",
                 heat=["#202124", "#1d3a5f", "#2f5f9a", "#4a86d4", "#8bb9f5"]),
    "light": dict(paper="#f4f3ef", surface="#fefefc", ink="#161616", ink2="#33332f", muted="#5f5e59", line="#dddcd7", line2="#b9b8b2", accent="#1b64be", hi="#d9531a",
                  heat=["#e6e5e0", "#bcd3ef", "#7fa9df", "#3f7ccc", "#1b64be"]),
}
SANS = "'Segoe UI', Helvetica, Arial, sans-serif"
CONDENSED = "'Arial Narrow', 'Roboto Condensed', 'Helvetica Neue', Arial, sans-serif"
MONO = "ui-monospace, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace"

def dots(pid, color, step=6, size=4):
    """A fill made of square dots, the site's dot-matrix style."""
    return (f'<pattern id="{pid}" width="{step}" height="{step}" patternUnits="userSpaceOnUse">'
            f'<rect width="{size}" height="{size}" rx="0.6" fill="{color}"/></pattern>')

GREET = [  # the dictionary entry cycles through the greeting, its English sense and its Spanish origin
    ("kumusta", "/ku-MUS-ta/", "Tagalog: hello, how are you"),
    ("hello", "/heh-LOH/", "English: the same greeting"),
    ("¿cómo está?", "/KO-mo es-TA/", "Spanish: where kumusta comes from"),
]

def greetings(t):
    n, each = len(GREET), 3.2
    out = []
    for i, (w, p, d) in enumerate(GREET):
        # visible for its own third of the cycle, with a short cross-fade
        a, b = i / n, (i + 1) / n
        anim = (f'<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;{a:.3f};{a + 0.03:.3f};{b - 0.03:.3f};{b:.3f};1" dur="{n * each}s" repeatCount="indefinite"/>' if i else
                f'<animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;{b - 0.03:.3f};{b:.3f};{1 - 0.03:.3f};1" dur="{n * each}s" repeatCount="indefinite"/>')
        out.append(f'<g opacity="{0 if i else 1}">{anim}<text x="72" y="80" font-family="{SANS}" font-size="30" font-weight="600" fill="{t["accent"]}">{E(w)} '
                   f'<tspan font-family="{MONO}" font-size="15" font-weight="400" fill="{t["muted"]}">{E(p)}  {E(d)}</tspan></text></g>')
    return "".join(out)

def header(t):
    W, H = 1200, 300
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Kumusta, this is Welch Allyn Vocal, data science and business administration student">
<defs>{dots("ink", t["ink"])}{dots("grid", t["line"], 12, 2)}
<clipPath id="reveal"><rect x="0" y="0" width="0" height="{H}"><animate attributeName="width" from="0" to="{W}" dur="1.6s" begin="0.2s" fill="freeze" calcMode="spline" keySplines="0.2 0.8 0.2 1" keyTimes="0;1"/></rect></clipPath></defs>
<rect width="{W}" height="{H}" rx="18" fill="{t["paper"]}"/>
<rect x="1" y="1" width="{W - 2}" height="{H - 2}" rx="17" fill="url(#grid)" stroke="{t["line"]}"/>
<rect x="56" y="54" width="3" height="58" fill="{t["accent"]}"/>
{greetings(t)}
<text x="72" y="106" font-family="{MONO}" font-size="15" fill="{t["ink2"]}">this is &#8594;</text>
<g clip-path="url(#reveal)"><text x="52" y="222" font-family="{CONDENSED}" font-size="128" font-weight="900" letter-spacing="-2" textLength="1096" lengthAdjust="spacingAndGlyphs" fill="url(#ink)">WELCH ALLYN VOCAL</text></g>
<text x="56" y="268" font-family="{SANS}" font-size="20" fill="{t["ink2"]}">Data science and business administration student · AIM and University of Houston · Data Science Intern, Converge ICT</text>
<circle cx="1140" cy="80" r="6" fill="{t["hi"]}"><animate attributeName="opacity" values="1;0.35;1" dur="2.4s" repeatCount="3"/></circle>
</svg>'''

CARDS = [  # slug, project, big figure, what it means, data trail
    ("deadlock-playstyles", "Ranked match playstyles", "+3.4", "points: Fighters win more often than their hero's average", "100 GB · 65.4M rows · AWS EMR"),
    ("wikipedia-routes", "Wikipedia traffic routes", "24→36%", "of arrivals came from article links, 2018 to 2025", "2.48B referral records · Spark SQL"),
    ("coursera-recommender", "Coursera next-course recommender", "2.2×", "the hit rate of a popular-courses list", "1.45M reviews · six recommenders"),
    ("ph-address-intelligence", "Philippine address intelligence", "90%", "of the baseline's wrong towns: province names read as towns", "50,000 addresses per suite · in development"),
    ("pokemon-team-performance", "Pokélytics", "62%", "test accuracy predicting a 57% win rate from the team alone", "1,365 teams · 86 features"),
    ("reddit-bridges", "Reddit network and bridge users", "12.3%", "of active users connect the communities", "46.7M interactions · 500 subreddits"),
]

try:
    import build_cases as _bc  # origin tags, shared with the site's project cards
except ImportError:  # the nightly job has only this script: it redraws the heatmap alone
    _bc = None

def card(t, slug, name, fig, what, trail):
    tag = _bc.ORIGIN[slug][1]
    W, H = 580, 210
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="{E(name)}: {E(fig)} {E(what)}">
<defs>{dots("acc", t["accent"], 5, 3.4)}</defs>
<rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" rx="14" fill="{t["surface"]}" stroke="{t["line"]}"/>
<text x="28" y="40" font-family="{MONO}" font-size="13" fill="{t["muted"]}">{E(name)}</text>
<rect x="{W - 28 - (len(tag) * 6.6 + 20):.0f}" y="24" width="{len(tag) * 6.6 + 20:.0f}" height="22" rx="11" fill="none" stroke="{t["line2"]}"/>
<text x="{W - 28 - (len(tag) * 6.6 + 20) / 2:.0f}" y="39" text-anchor="middle" font-family="{MONO}" font-size="11" fill="{t["muted"]}">{E(tag)}</text>
<text x="24" y="122" font-family="{CONDENSED}" font-size="84" font-weight="900" letter-spacing="-1" fill="url(#acc)">{E(fig)}</text>
<text x="28" y="152" font-family="{SANS}" font-size="16" fill="{t["ink2"]}">{E(what)}</text>
<line x1="28" x2="{W - 28}" y1="172" y2="172" stroke="{t["line"]}"/>
<text x="28" y="194" font-family="{MONO}" font-size="12" fill="{t["muted"]}">{E(trail)}</text>
<text x="{W - 28}" y="194" text-anchor="end" font-family="{SANS}" font-size="13" font-weight="600" fill="{t["accent"]}">Case study &#8594;</text>
</svg>'''

def stats(t):
    """The README's closing numbers, from the Build log's data in index.html (the nightly job redraws this):
    contributions in the last year, active days, repositories and the date of the last commit."""
    import json, datetime
    idx = open("index.html", encoding="utf-8").read()
    days = json.loads(re.search(r'<script[^>]*id="act-data"[^>]*>(.*?)</script>', idx, re.S).group(1))
    keys = sorted(days)
    n = sum(int(r[1]) for k in keys for r in days[k]); repos = {r[0] for k in keys for r in days[k]}
    last = datetime.date.fromisoformat(keys[-1]).strftime("%d %b %Y").lstrip("0") if keys else "-"
    items = [(f"{n:,}", "Contributions, last 12 months"), (f"{len(keys):,}", "Active days"), (str(len(repos)), "Repositories"), (last, "Last commit")]
    W, H, cw = 760, 78, 190
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="{E("; ".join(f"{l}: {v}" for v, l in items))}">']
    for i, (v, l) in enumerate(items):
        cx = cw * i + cw / 2
        if i: o.append(f'<rect x="{cw * i}" y="18" width="1" height="42" fill="{t["line2"]}"/>')
        o.append(f'<text x="{cx}" y="36" text-anchor="middle" font-family="{SANS}" font-size="22" font-weight="700" fill="{t["ink"]}">{E(v)}</text>')
        o.append(f'<text x="{cx}" y="58" text-anchor="middle" font-family="{MONO}" font-size="11" fill="{t["muted"]}">{E(l)}</text>')
    o.append("</svg>")
    return "".join(o)

def heatmap(t):
    s = open("index.html", encoding="utf-8").read()
    m = re.search(r'<svg class="act-svg" viewBox="0 0 (\d+) (\d+)"[^>]*>(.*?)</svg>', s, re.S)
    w, h, body = int(m.group(1)), int(m.group(2)), m.group(3)
    total = re.search(r'<p class="act-tot"><b>([\d,]+)</b>', s).group(1)
    upd = re.search(r'Updated daily, last on ([^<]+)<', s).group(1)
    body = re.sub(r'<title>.*?</title>', '', body)
    body = re.sub(r' (?:data-d|data-n|tabindex|role|aria-label)="[^"]*"', '', body)
    body = re.sub(r' style="--w:\d+"', '', body)
    for i in range(5): body = body.replace(f'class="c g{i}"', f'fill="{t["heat"][i]}"')
    body = re.sub(r'<text class="act-m"', f'<text font-family="{MONO}" font-size="11" fill="{t["muted"]}"', body)
    PAD, TOP = 24, 56
    W, H = w + 2 * PAD, h + TOP + 20
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="GitHub contributions per day, {total} in the last year, updated {E(upd)}">
<rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" rx="14" fill="{t["surface"]}" stroke="{t["line"]}"/>
<text x="{PAD}" y="34" font-family="{SANS}" font-size="16" font-weight="600" fill="{t["ink"]}">Build log <tspan font-weight="400" fill="{t["muted"]}">· {total} contributions · updated {E(upd)}</tspan></text>
<g transform="translate({PAD} {TOP})">{body}</g>
</svg>'''

BUTTONS = [  # name, label, small icon path (16x16 box), primary
    ("portfolio", "Portfolio", "M3 8h10M9 4l4 4-4 4", True),
    ("resume", "Résumé PDF", "M4.5 2.5h5l3 3v8h-8zM9.5 2.5v3h3", False),
    ("linkedin", "LinkedIn", "M3 6.5v6.5M3 3.4v.2M6.5 13V9.2c0-1.6 1-2.7 2.4-2.7S11 7.6 11 9.2V13M6.5 6.5V13", False),
    ("email", "Email", "M2.5 4.5h11v7h-11zM2.5 4.8l5.5 4 5.5-4", False),
]

def button(t, name, label, path, primary):
    """A pill in the site's contact-row look: soft corners, a hairline border, a muted icon and the label.
    The portfolio pill's icon takes the accent color."""
    w = 44 + int(len(label) * 8.2) + 18
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="44" viewBox="0 0 {w} 44" role="img" aria-label="{E(label)}">
<rect x="0.75" y="0.75" width="{w - 1.5}" height="42.5" rx="12" fill="{t["surface"]}" stroke="{t["line2"]}" stroke-width="1.2"/>
<g transform="translate(17 14)" fill="none" stroke="{t["accent"] if primary else t["muted"]}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="{path}"/></g>
<text x="42" y="27.5" font-family="{SANS}" font-size="15" font-weight="600" fill="{t["ink"]}">{E(label)}</text>
</svg>'''

def rule(t):
    """The hairline that flanks the centered contact row."""
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="90" height="44" viewBox="0 0 90 44" aria-hidden="true"><rect x="0" y="21.5" width="90" height="1" fill="{t["line2"]}"/></svg>'

def signoff(t):
    """Closing line, after the site\'s contact band: thank-you, the dotted WV mark, and where."""
    W, H, cx, cy = 640, 120, 320, 60
    ring = "".join(f'<circle cx="{cx + 46 * __import__("math").cos(i * 6.2832 / 38):.1f}" cy="{cy + 46 * __import__("math").sin(i * 6.2832 / 38):.1f}" r="1.9" fill="{t["accent"]}"/>' for i in range(38))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Thank you for visiting. Built in Makati City, Philippines">
{ring}<circle cx="{cx}" cy="{cy}" r="36" fill="none" stroke="{t["accent"]}" stroke-width="1.2" opacity="0.5"/>
<text x="{cx}" y="{cy + 9}" text-anchor="middle" font-family="{SANS}" font-size="26" font-weight="700" fill="{t["accent"]}">WV</text>
<text x="{cx - 70}" y="{cy + 6}" text-anchor="end" font-family="{SANS}" font-size="16" fill="{t["ink2"]}">Thank you for visiting</text>
<text x="{cx + 70}" y="{cy + 6}" font-family="{SANS}" font-size="16" fill="{t["ink2"]}">Built in Makati City, Philippines</text>
</svg>'''

try:
    import gen_skills as _gs
except ImportError:
    _gs = None

def skills(t):
    groups = ["Internships", "Projects", "Leadership and volunteering"]
    col = {"Internships": t["hi"], "Projects": t["accent"], "Leadership and volunteering": t["muted"]}
    gof = {k: g for k, label, g, href in _gs.COLS}
    # The README covers the data work only, so the marketing project (gs) and its skill are left out here.
    rows = [(name, [sum(1 for k in ev if gof[k] == g and k != "gs") for g in groups]) for name, desc, ev in _gs.SKILLS if set(ev) - {"gs"}]
    W, LX, BX, U, RH, TOP = 880, 28, 330, 38, 40, 70
    H = TOP + len(rows) * RH + 20
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Pieces of work behind each skill">',
         f'<rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" rx="14" fill="{t["surface"]}" stroke="{t["line"]}"/>',
         f'<text x="{LX}" y="38" font-family="{SANS}" font-size="16" font-weight="600" fill="{t["ink"]}">Pieces of work behind each skill</text>']
    x = BX
    for g in groups:
        o.append(f'<rect x="{x}" y="27" width="10" height="10" rx="2" fill="{col[g]}"/><text x="{x + 16}" y="36" font-family="{MONO}" font-size="11" fill="{t["muted"]}">{E(g)}</text>')
        x += 16 + len(g) * 6.8 + 22
    for i, (name, counts) in enumerate(rows):
        y = TOP + i * RH
        o.append(f'<text x="{LX}" y="{y + 20}" font-family="{SANS}" font-size="14" fill="{t["ink2"]}">{E(name)}</text>')
        x = BX
        for g, n in zip(groups, counts):
            for _ in range(n):
                o.append(f'<rect x="{x}" y="{y + 7}" width="{U - 4}" height="18" rx="4" fill="{col[g]}"/>'); x += U
        o.append(f'<text x="{x + 8}" y="{y + 21}" font-family="{MONO}" font-size="13" font-weight="600" fill="{t["ink"]}">{sum(counts)}</text>')
    o.append("</svg>")
    return "".join(o)

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    full = _bc is not None and _gs is not None
    for k, t in THEMES.items():
        open(f"{OUT}/build-log-{k}.svg", "w", encoding="utf-8").write(heatmap(t))
        open(f"{OUT}/stats-{k}.svg", "w", encoding="utf-8").write(stats(t))
        if not full: continue
        open(f"{OUT}/header-{k}.svg", "w", encoding="utf-8").write(header(t))
        for c in CARDS: open(f"{OUT}/card-{c[0]}-{k}.svg", "w", encoding="utf-8").write(card(t, *c))
        open(f"{OUT}/skills-{k}.svg", "w", encoding="utf-8").write(skills(t))
        for b in BUTTONS: open(f"{OUT}/btn-{b[0]}-{k}.svg", "w", encoding="utf-8").write(button(t, *b))
        open(f"{OUT}/rule-{k}.svg", "w", encoding="utf-8").write(rule(t))
        open(f"{OUT}/signoff-{k}.svg", "w", encoding="utf-8").write(signoff(t))
    print("readme images written" + ("" if full else " (heatmap only)"))
