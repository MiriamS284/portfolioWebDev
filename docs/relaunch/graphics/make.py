"""Ablaufgrafiken für die Case Studies (DE/EN), gerendert mit Chrome.

Aufruf: python3 make.py  ->  out/<name>-<lang>.png und src/<name>-<lang>.html
"""
import asyncio
import base64
import html
import pathlib

from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).parent
FONTS = ROOT / "fonts"
OUT = ROOT / "out"
SRC = ROOT / "src"
W, H = 1600, 900


def font_face(name, file):
    data = base64.b64encode((FONTS / file).read_bytes()).decode()
    return (
        f"@font-face{{font-family:'{name}';src:url(data:font/woff2;base64,{data}) format('woff2');"
        "font-weight:100 900;}"
    )


CSS = (
    font_face("Inter", "inter-latin-wght-normal.woff2")
    + font_face("Space Grotesk", "space-grotesk-latin-wght-normal.woff2")
    + f"""
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:{W}px;height:{H}px;background:#f8fafc;color:#0f172a;font-family:Inter,sans-serif;
  padding:64px 80px;display:flex;flex-direction:column}}
.kicker{{font-size:20px;letter-spacing:.18em;text-transform:uppercase;color:#64748b;font-weight:600}}
h1{{font-family:'Space Grotesk',sans-serif;font-size:46px;font-weight:600;margin-top:10px;letter-spacing:-.01em}}
.stage{{flex:1;display:flex;align-items:center;gap:28px;margin-top:40px}}
.col{{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;height:100%;justify-content:center}}
.card{{background:#fff;border:1.5px solid #e2e8f0;border-radius:18px;padding:26px 28px}}
.card.dark{{background:#0f172a;color:#f8fafc;border-color:#0f172a}}
.card.dark .sub,.card.dark li{{color:#cbd5e1}}
.card h2{{font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:600}}
.sub{{font-size:19px;color:#64748b;margin-top:4px}}
ul{{list-style:none;margin-top:16px;display:flex;flex-direction:column;gap:9px}}
li{{font-size:21px;color:#334155;padding-left:22px;position:relative;line-height:1.3}}
li:before{{content:'';position:absolute;left:0;top:11px;width:8px;height:8px;border-radius:50%;background:#94a3b8}}
li.plus:before{{background:#0f172a}}
.card.dark li:before{{background:#94a3b8}}
.arrow{{font-size:44px;color:#94a3b8;flex:0 0 auto;font-family:Inter}}
.foot{{margin-top:28px;font-size:20px;color:#475569;border-top:1.5px solid #e2e8f0;padding-top:18px;display:flex;gap:28px;flex-wrap:wrap}}
.foot b{{color:#0f172a;font-weight:600}}
.tag{{display:inline-block;font-size:16px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;
  color:#475569;background:#e2e8f0;border-radius:999px;padding:5px 12px;margin-bottom:12px}}
.card.dark .tag{{background:#1e293b;color:#cbd5e1}}
.grid3{{display:flex;gap:18px}}
.grid3 .card{{flex:1;padding:20px 22px}}
.grid3 h2{{font-size:24px}}
"""
)


def card(title, sub=None, items=(), dark=False, tag=None, plus=()):
    lis = "".join(f"<li>{html.escape(i)}</li>" for i in items)
    lis += "".join(f'<li class="plus">{html.escape(i)}</li>' for i in plus)
    return (
        f'<div class="card{" dark" if dark else ""}">'
        + (f'<span class="tag">{html.escape(tag)}</span>' if tag else "")
        + f"<h2>{html.escape(title)}</h2>"
        + (f'<div class="sub">{html.escape(sub)}</div>' if sub else "")
        + (f"<ul>{lis}</ul>" if lis else "")
        + "</div>"
    )


def page(kicker, title, stage_html, foot):
    foot_html = "".join(f"<span>{f}</span>" for f in foot)
    return (
        f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>"
        f'<div class="kicker">{html.escape(kicker)}</div><h1>{html.escape(title)}</h1>'
        f'<div class="stage">{stage_html}</div><div class="foot">{foot_html}</div></body></html>'
    )


ARROW = '<div class="arrow">→</div>'


def col(*cards):
    return '<div class="col">' + "".join(cards) + "</div>"


# ─── Grafiken ────────────────────────────────────────────────────────────────

def kinderschutz(l):
    t = {
        "de": dict(
            k="Fachportal Netzwerk Kinderschutz & Frühe Hilfen", h="Wer sieht was?",
            pub=("Öffentlich", "Eltern, Kinder und Jugendliche, Interessierte",
                 ["Angebote und Neuigkeiten", "Termine mit Kalenderexport", "Familiennavi: Karte der Anlaufstellen", "Öffentliche Dokumente"]),
            fk=("Fachkräfte", "nach Anmeldung", ["Alles Öffentliche"], ["Interne Unterlagen", "Austausch im Netzwerk"]),
            red=("Redaktion", "Verwaltung des Landkreises", ["Pflegt Inhalte, Termine und Karte", "Lädt Dokumente hoch", "Deutsch und Englisch"]),
            foot=["<b>Regeln in der Datenbank:</b> gelten an jeder Stelle des Portals",
                  "<b>Dateien privat:</b> Abruf nur nach Prüfung, Links verfallen nach Minuten"],
        ),
        "en": dict(
            k="Specialist portal, Child Protection & Early Support Network", h="Who sees what?",
            pub=("Public", "Parents, children and young people, anyone interested",
                 ["Services and news", "Events with calendar export", "Familiennavi: map of contact points", "Public documents"]),
            fk=("Professionals", "after login", ["Everything public"], ["Internal documents", "Exchange within the network"]),
            red=("Editorial team", "District administration", ["Maintains content, events and map", "Uploads documents", "German and English"]),
            foot=["<b>Rules in the database:</b> apply everywhere in the portal",
                  "<b>Private files:</b> access only after a check, links expire after minutes"],
        ),
    }[l]
    p, f, r = t["pub"], t["fk"], t["red"]
    stage = (
        col(card(p[0], p[1], p[2]))
        + ARROW
        + col(card(f[0], f[1], f[2], plus=f[3]))
        + '<div style="width:28px"></div>'
        + col(card(r[0], r[1], r[2], dark=True))
    )
    return page(t["k"], t["h"], stage, t["foot"])


def coaching(l):
    t = {
        "de": dict(
            k="Kundenportal und Verwaltung für einen Health Coach", h="Eine Anwendung, zwei Bereiche",
            lib=("Bibliothek", "einmal anlegen, immer wieder nutzen", ["SMART-Ziele", "Trainingsvorlagen", "Rezepte und Ernährungsstrategien"]),
            adm=("Verwaltungsbereich", "für den Coach", ["Kunden mit Anamnese, Zielen und Plänen", "Termine, auch als Kalender-Abo", "Angebote → Rechnungen als PDF", "Blogbeiträge"]),
            cli=("Kundenportal", "geschützter Zugang für Kunden", ["Trainings- und Ernährungspläne", "SMART-Ziele und Fortschritt", "Tagebuch und Feedback", "Anamnesebogen online statt per E‑Mail"]),
            foot=["<b>Individuelle Pläne:</b> aus der Bibliothek zusammengestellt, nur das Abweichende wird angepasst"],
        ),
        "en": dict(
            k="Client portal and back office for a health coach", h="One application, two areas",
            lib=("Library", "create once, use again and again", ["SMART goals", "Training templates", "Recipes and nutrition strategies"]),
            adm=("Back office", "for the coach", ["Clients with history, goals and plans", "Appointments, also as calendar feed", "Quotes → invoices as PDF", "Blog posts"]),
            cli=("Client portal", "protected login for clients", ["Training and nutrition plans", "SMART goals and progress", "Diary and feedback", "Health questionnaire online, not by email"]),
            foot=["<b>Individual plans:</b> put together from the library, only what differs is adjusted"],
        ),
    }[l]
    stage = (
        col(card(*t["lib"]))
        + ARROW
        + col(card(*t["adm"], dark=True))
        + '<div class="arrow">↔</div>'
        + col(card(*t["cli"]))
    )
    return page(t["k"], t["h"], stage, t["foot"])


def plattform(l):
    t = {
        "de": dict(
            k="Mandantenfähige Plattform für Coaches", h="Viele Coaches, getrennte Daten",
            plat=("Plattform", "gemeinsame Basis", ["Ein Code, ein Betrieb", "Server in Deutschland", "Rollen: Admin und Trainer", "Gesundheitsdaten erst nach Einwilligung"]),
            coaches=[("Coach A", "eigene Farben, Logo, Domain"), ("Coach B", "eigene Kunden und Daten"), ("Coach C", "eigenes Angebot")],
            cli=("Kundenbereich", "für die Kunden jedes Coaches", ["Ziele, Trainings- und Ernährungspläne", "Tagesziele abhaken, Wochen‑Check", "Training protokollieren, Werte eintragen", "Fortschritt in vier Bereichen"]),
            foot=["<b>Datentrennung in der Datenbank:</b> niemand sieht Daten eines anderen Coaches",
                  "<b>Nächster Schritt:</b> KI-Entwürfe für Pläne und Auswertungen, entschieden wird vom Coach"],
        ),
        "en": dict(
            k="Multi-tenant platform for coaches", h="Many coaches, separate data",
            plat=("Platform", "shared foundation", ["One codebase, one operation", "Servers in Germany", "Roles: admin and trainer", "Health data only after consent"]),
            coaches=[("Coach A", "own colours, logo, domain"), ("Coach B", "own clients and data"), ("Coach C", "own offering")],
            cli=("Client area", "for each coach's clients", ["Goals, training and nutrition plans", "Tick off daily goals, weekly check-in", "Log training, enter measurements", "Progress in four areas"]),
            foot=["<b>Data separation in the database:</b> no one sees another coach's data",
                  "<b>Next step:</b> AI drafts for plans and evaluations, the coach decides"],
        ),
    }[l]
    coaches = '<div class="col">' + "".join(card(n, s) for n, s in t["coaches"]) + "</div>"
    stage = col(card(*t["plat"], dark=True)) + ARROW + coaches + ARROW + col(card(*t["cli"]))
    return page(t["k"], t["h"], stage, t["foot"])


def pianist(l):
    t = {
        "de": dict(
            k="Webpräsenz für einen Konzertpianisten", h="Konzert eintragen, Repertoire pflegt sich mit",
            a=("Konzert eintragen", "im Redaktionssystem", ["Datum, Ort, Programm", "Werke für das Repertoire markieren"]),
            b=("Veröffentlichen", "erweiterte Aktion im CMS", ["Konzert erscheint auf der Website", "Markierte Werke werden übernommen"]),
            c=("Repertoire", "immer aktuell", ["Auf der Website", "Als PDF auf Deutsch, Englisch, Russisch"]),
            foot=["<b>Drei Sprachen</b> aus einem Datenmodell", "<b>Keine Doppelarbeit:</b> jedes Werk wird nur einmal erfasst"],
        ),
        "en": dict(
            k="Web presence for a concert pianist", h="Enter a concert, the repertoire updates itself",
            a=("Enter a concert", "in the editing system", ["Date, venue, programme", "Mark works for the repertoire"]),
            b=("Publish", "extended action in the CMS", ["Concert appears on the website", "Marked works are added"]),
            c=("Repertoire", "always up to date", ["On the website", "As PDF in German, English, Russian"]),
            foot=["<b>Three languages</b> from one data model", "<b>No duplicate work:</b> every piece is entered only once"],
        ),
    }[l]
    stage = col(card(*t["a"])) + ARROW + col(card(*t["b"], dark=True)) + ARROW + col(card(*t["c"]))
    return page(t["k"], t["h"], stage, t["foot"])


def linkedgen(l):
    t = {
        "de": dict(
            k="KI-gestützte LinkedIn-Beiträge", h="Der Stil-Leitfaden als Herzstück",
            a=("Assistent", "einmalig, in mehreren Schritten", ["Tonalität", "Zielgruppe", "Themen", "Beispiele"]),
            b=("Stil-Leitfaden", "gespeichert", ["Wird bei jedem Beitrag mitgegeben", "Ton und Themen bleiben gleich"]),
            c=("Beitrag", "erzeugt über die OpenAI API", ["Im Dashboard prüfen", "Bearbeiten", "Erst dann veröffentlichen"]),
            foot=["<b>Die Entscheidung</b>, was erscheint, bleibt bei der Person selbst"],
        ),
        "en": dict(
            k="AI-assisted LinkedIn posts", h="The style guide at the core",
            a=("Wizard", "once, in several steps", ["Tone", "Audience", "Topics", "Examples"]),
            b=("Style guide", "saved", ["Included with every post", "Tone and topics stay consistent"]),
            c=("Post", "generated via the OpenAI API", ["Review in the dashboard", "Edit", "Only then publish"]),
            foot=["<b>The decision</b> about what gets published stays with the person"],
        ),
    }[l]
    stage = col(card(*t["a"])) + ARROW + col(card(*t["b"], dark=True)) + ARROW + col(card(*t["c"]))
    return page(t["k"], t["h"], stage, t["foot"])


GRAPHICS = {
    "kinderschutz-zugriffsrechte": kinderschutz,
    "coaching-zwei-bereiche": coaching,
    "plattform-mandanten": plattform,
    "pianist-repertoire": pianist,
    "linkedgen-stil-leitfaden": linkedgen,
}


async def main():
    OUT.mkdir(exist_ok=True)
    SRC.mkdir(exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
        for name, fn in GRAPHICS.items():
            for lang in ("de", "en"):
                doc = fn(lang)
                (SRC / f"{name}-{lang}.html").write_text(doc, encoding="utf-8")
                await pg.set_content(doc, wait_until="load")
                await pg.evaluate("document.fonts.ready")
                over = await pg.evaluate("document.body.scrollHeight > %d" % H)
                await pg.screenshot(path=str(OUT / f"{name}-{lang}.png"), clip={"x": 0, "y": 0, "width": W, "height": H})
                print(name, lang, "OVERFLOW" if over else "ok")
        await browser.close()


asyncio.run(main())
