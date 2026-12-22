"""Build log: GitHub contributions as a day-by-day heatmap.

Runs every night in the public repo (GitHub Action "Build log") and before each deploy:
    python gen_activity.py
Needs `gh` signed in, or GH_TOKEN set (the Action provides it). Only the public contribution
calendar is read. Writes the section into index.html between the ACTIVITY markers.
"""
import datetime as dt, json, re, subprocess

USER = "wafvocal"
END = dt.date.today()

def github():
    q = '{ user(login:"%s"){ createdAt contributionsCollection{ contributionCalendar{ weeks{ contributionDays{ date contributionCount }}}}}}' % USER
    out = subprocess.run(["gh", "api", "graphql", "-f", f"query={q}"], capture_output=True, text=True, check=True).stdout
    u = json.loads(out)["data"]["user"]
    days = {x["date"]: x["contributionCount"] for w in u["contributionsCollection"]["contributionCalendar"]["weeks"] for x in w["contributionDays"]}
    return days, dt.date.fromisoformat(u["createdAt"][:10])

def heatmap(counts, start, end, cuts, cls, unit, note=None):
    s0 = start - dt.timedelta(days=(start.weekday() + 1) % 7)  # weeks start on Sunday
    P, C, TOP = 16, 13, 22
    weeks = (end - s0).days // 7 + 1
    W, H = weeks * P, TOP + 7 * P
    o = [f'<svg class="act-svg" viewBox="0 0 {W} {H + (26 if note else 0)}" role="img" aria-label="{unit.capitalize()} per day, {start:%B %Y} to {end:%B %Y}">']
    last_m, last_w = None, 0
    for w in range(weeks):
        d0 = s0 + dt.timedelta(weeks=w)
        if d0.month != last_m:
            if w == 0 or w - last_w >= 3:  # skip a label that would crowd the previous one
                o.append(f'<text class="act-m" x="{w * P}" y="12">{d0:%b}</text>'); last_w = w
            last_m = d0.month
        for k in range(7):
            d = d0 + dt.timedelta(days=k)
            if d < start or d > end: continue
            n = counts.get(d.isoformat(), 0)
            lv = sum(n >= c for c in cuts)
            label = f"{d:%a %d %b %Y}: {n} {unit if n != 1 else unit[:-1]}"
            o.append(f'<rect class="c {cls}{lv}" style="--w:{w}" x="{w * P}" y="{TOP + k * P}" width="{C}" height="{C}" rx="3"><title>{label}</title></rect>')
    if note:
        a, b, text = note
        xa = ((a - s0).days // 7) * P; xb = ((b - s0).days // 7) * P + C
        y = H + 6
        o.append(f'<path class="act-brace" d="M{xa} {y}v6H{xb}v-6"/><text class="act-note" x="{(xa + xb) / 2:.0f}" y="{y + 20}" text-anchor="middle">{text}</text>')
    o.append("</svg>")
    return "".join(o)

def legend(cls, label):
    sw = "".join(f'<i class="{cls}{i}"></i>' for i in range(5))
    return f'<p class="act-key"><span>Less</span>{sw}<span>More</span><span class="act-src">{label}</span></p>'

def build():
    gh, joined = github()
    start = max(joined, END - dt.timedelta(weeks=52))
    win = {d: n for d, n in gh.items() if start.isoformat() <= d <= END.isoformat()}
    total, active = sum(win.values()), sum(1 for n in win.values() if n)
    body = (f'<div class="act-row"><p class="act-name">In code</p><div class="act-map">{heatmap(gh, start, END, [1, 3, 6, 15], "g", "contributions")}'
            f'{legend("g", "GitHub")}</div><p class="act-tot"><b>{total:,}</b> contributions<span>{active} active days since {start:%B %Y}</span></p></div>')
    return ('<!--ACTIVITY:start--><section class="wrap sec" id="activity" aria-labelledby="act-h">\n'
            f'<h2 class="sec-title" id="act-h">Build log <span>Updated daily, last on {END.day} {END:%b %Y}</span></h2>\n'
            f'<div class="act-plate">{body}</div>\n</section><!--ACTIVITY:end-->')

if __name__ == "__main__":
    s = open("index.html", encoding="utf-8").read()
    block = build()
    if "<!--ACTIVITY:start-->" in s:
        s = re.sub(r"<!--ACTIVITY:start-->.*?<!--ACTIVITY:end-->", lambda _: block, s, flags=re.S)
    else:
        s = s.replace('<section class="wrap sec" id="skills"', block + "\n\n" + '<section class="wrap sec" id="skills"', 1)
    open("index.html", "w", encoding="utf-8").write(s)
    print("activity written")
