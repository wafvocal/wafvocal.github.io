"""Builds the homepage Scale and Timeline sections from figures already on the site, and inserts them into index.html.
Run: python gen_sections.py (idempotent: it replaces the sections between their markers)."""
import datetime, html, math, re
TODAY = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).date()  # Manila date, also on UTC servers
E = html.escape

ITEMS = [("Wikipedia referral records", 2.48e9, "2.48B", "work/wikipedia-routes.html"),
         ("Ranked match player rows", 65.4e6, "65.4M", "work/deadlock-playstyles.html"),
         ("Reddit comments and posts", 274e6, "274M", "work/reddit-bridges.html"),
         ("Converge ICT address records", 4e6, "4M+", "#j1"),
         ("Coursera reviews", 1.45e6, "1.45M", "work/coursera-recommender.html"),
         ("Novo Nordisk rows reconciled", 1e6, "1M+", "#j2"),
         ("Address benchmark addresses, per suite", 5e4, "50,000", "work/ph-address-intelligence.html")]

SHORT = ["Wikipedia referrals", "Ranked match player rows", "Reddit comments and posts", "Converge address records", "Coursera reviews", "Novo Nordisk rows", "Benchmark addresses, per suite"]

def scale():
    """A compact block for the cover: one thin bar per dataset, log axis by default, switchable to linear."""
    rows = []
    for (a, v, c, h), short in zip(ITEMS, SHORT):
        lg = (math.log10(v) - 4) / 6
        ln = v / 2.5e9
        rows.append(f'<li><a href="{h}" title="{E(a)}"><span class="ms-l">{E(short)}</span><span class="ms-v">{c}</span>'
                    f'<span class="ms-t" style="--log:{lg:.4f};--lin:{max(ln, 0.002):.4f}"><i></i><b></b></span></a></li>')
    return ('<!--SCALE:start--><div class="mini-scale" data-mode="log">'
            '<div class="ms-h"><p>Data behind the work</p><div class="seg seg-sm" role="group" aria-label="Axis"><button type="button" data-mode="log" aria-pressed="true">Log</button><button type="button" data-mode="lin" aria-pressed="false">Linear</button></div></div>'
            f'<ol class="ms-rows">{"".join(rows)}</ol>'
            '<p class="ms-axis ms-axis-log" aria-hidden="true"><span>10K</span><span>1M</span><span>100M</span><span>10B</span></p>'
            '<p class="ms-axis ms-axis-lin" aria-hidden="true"><span>0</span><span>0.83B</span><span>1.67B</span><span>2.5B</span></p>'
            '</div><!--SCALE:end-->')

def timeline():
    """Journey drawn as a commit graph (like git log --graph), oldest first. The two degrees are the main lines;
    each internship, role and volunteer stint branches off where it starts and merges back where it ends.
    Rows are plain HTML; site.js measures them and draws the lanes as one SVG behind the list."""
    G = {"edu": "Education", "int": "Internships", "lead": "Leadership", "vol": "Volunteering", "proj": "Projects"}
    # (date label, lane, kind, parent lane, title, detail, link)
    # (date label, lane, kind, parent lane, segment, group, title, detail, link). Lanes are reused once a segment ends.
    R = [
        ("May 2024", 0, "root", None, "aim", "edu", "Graduated from Rizal National Science High School", "29 May 2024. STEM strand, with high honors", None),
        ("Jul 2024", 0, "commit", None, "aim", "edu", "Started at the Asian Institute of Management", "BS Data Science and Business Administration", "#education"),
        ("Aug 2024", 1, "start", 0, "uh", "edu", "Started at the University of Houston", "BBA, Management Information Systems: the second degree of the double degree", "#education"),
        ("Jan 2025", 3, "start", 1, "vis", "lead", "Associate Editor, AIM Visionary", "Student publication: 50+ articles copyedited for a 20-writer team, 25% faster turnaround", "#l1"),
        ("Jan 2025", 4, "start", 1, "photo", "lead", "Spiels and Content Committee Head, AIM Photography Club", "Student organization", "#l2"),
        ("Jun 2025", 2, "start", 1, "novo", "int", "Data Management and Content Migration Intern, Novo Nordisk", "1M+ rows reconciled across 10 databases, a Power BI coaching dashboard for 20+ users", "#j2"),
        ("Aug 2025", 2, "end", 1, "novo", "int", "Novo Nordisk internship ends", None, None),
        ("Sep 2025", 4, "commit", None, "photo", "lead", "rewindbsdsba.com", "Led the 5-member team that set the site's content structure and page hierarchy", "#l2"),
        ("Jan 2026", 3, "end", 1, "vis", "lead", "AIM Visionary term ends", None, None),
        ("Jan 2026", 4, "end", 1, "photo", "lead", "AIM Photography Club term ends", None, None),
        ("Mar 2026", 3, "start", 1, "ymca", "vol", "Student Volunteer, YMCA Makati NSTP 2", "10 Mar to 28 Apr 2026. The HUMSS cluster activity of a Senior High School Career Camp", "#volunteering"),
        ("Mar 2026", 4, "start", 1, "proj", "proj", "Reddit community network", "Pair project for the ACCeSs lab, later rebuilt as a study", "work/reddit-bridges.html"),
        ("Dec 2026", 4, "commit", None, "proj", "proj", "Reddit co-membership network", "Five network backbones tested on next-month joins; version 1.0 released", "work/reddit-bridges.html"),
        ("Apr 2026", 3, "end", 1, "ymca", "vol", "NSTP 2 ends", None, None),
        ("May 2026", 4, "commit", None, "proj", "proj", "Pokélytics: predicting Pokémon team performance", "Colloquium group project on predicting winning teams", "work/pokemon-team-performance.html"),
        ("Dec 2026", 4, "commit", None, "proj", "proj", "Predicting winning Pokémon VGC teams", "Rebuilt as a tested package; best mean accuracy 62.2% against a 62.5% bar", "work/pokemon-team-performance.html"),
        ("Jul 2026", 4, "commit", None, "proj", "proj", "Business location intelligence for MSMEs", "No reviewed location tool meets more than two of five site-selection needs", "work/location-intelligence.html"),
        ("Sep 2026", 2, "start", 1, "conv", "int", "Data Science Intern, Converge ICT Solutions", "95 to 99% fill accuracy across 4M+ address records, 100+ workdays of manual work removed", "#j1"),
        ("Oct 2026", 4, "commit", None, "proj", "proj", "Coursera next-course recommender", "Three models find the next course for 36.2% to 36.4% of learners; popular courses, 16.2%", "work/coursera-recommender.html"),
        ("Nov 2026", 4, "commit", None, "proj", "proj", "How readers arrive at English Wikipedia", "Article links grew from 24.0% to 35.9% of arrivals", "work/wikipedia-routes.html"),
        ("Dec 2026", 4, "commit", None, "proj", "proj", "Global terrorism dashboard", "Deaths rose more than fivefold to 44,648 in 2014; five Tableau pages, live on Tableau Public", "work/terrorism-dashboard.html"),
        ("Dec 2026", 4, "commit", None, "proj", "proj", "Ranked match playstyles", "Fighters win 3.4 points more often than their hero's average", "work/deadlock-playstyles.html"),
        (f"{TODAY.day} {TODAY:%b %Y}", 0, "now", None, "", "edu", "Now", "Year 3 of 4, interning at Converge ICT", None),
        ("Jun 2028", 0, "future", 1, "", "edu", "Expected graduation, both degrees", "Asian Institute of Management and University of Houston", None),
    ]
    rows, year = [], None
    for d, lane, kind, par, seg, g, t, x, h in R:
        y = d[-4:]
        if y != year:
            rows.append(f'<li class="cg-year" aria-hidden="true"><span>{y}</span></li>')
            year = y
        title = f'<a href="{h}">{E(t)}</a>' if h else f'<span>{E(t)}</span>'
        det = f'<span class="cg-x">{E(x)}</span>' if x else ""
        attrs = f' data-lane="{lane}" data-kind="{kind}" data-g="{g}" data-seg="{seg}"' + (f' data-from="{par}"' if par is not None else "")
        rows.append(f'<li class="cg-row cg-{kind}"{attrs}><time class="cg-d">{E(d)}</time><span class="cg-g" aria-hidden="true"></span>'
                    f'<p class="cg-t">{title}{det}</p></li>')
    chips = "".join(f'<button type="button" class="cg-chip" data-g="{k}" aria-pressed="false"><i class="cg-sw cg-sw-{k}"></i>{v}</button>' for k, v in G.items())
    return ('<!--TIMELINE:start--><section class="wrap sec" id="timeline" aria-labelledby="tl-h">\n'
            '<h2 class="sec-title" id="tl-h">Timeline <span>May 2024 to June 2028</span></h2>\n'
            f'<div class="cg"><div class="cg-bar" role="group" aria-label="Highlight one kind of entry">{chips}</div>'
            f'<div class="cg-body"><svg class="cg-svg" aria-hidden="true"></svg><ol class="cg-list">{"".join(rows)}</ol></div></div>'
            '\n</section><!--TIMELINE:end-->')

if __name__ == "__main__":
    s = open("index.html", encoding="utf-8").read()
    for mark, fn, before in [("SCALE", scale, '\n</div>\n<figure class="viewer"'), ("TIMELINE", timeline, '<section class="wrap sec" id="skills"')]:
        block = fn()
        if f"<!--{mark}:start-->" in s:
            s = re.sub(rf"<!--{mark}:start-->.*?<!--{mark}:end-->", lambda _: block, s, flags=re.S)
        else:
            s = s.replace(before, ("\n" + block + before) if before.startswith("\n") else (block + "\n\n" + before), 1)
    open("index.html", "w", encoding="utf-8").write(s)
    print("sections written")
