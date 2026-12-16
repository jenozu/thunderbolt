"""Visual review captures. Run against `npm start` on loopback.

Usage: python tests/screenshots.py <label>   (e.g. before / after)
Writes test-artifacts/<label>/<engine>-<width>-<theme>-<view>.png (git-ignored).
localStorage is seeded with synthetic data only; nothing is read from or written
to the owner's own browser profile.
"""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3000/"
LABEL = sys.argv[1] if len(sys.argv) > 1 else "capture"
OUT = Path("test-artifacts") / LABEL
OUT.mkdir(parents=True, exist_ok=True)
L = "session-01/module-01/"
SEED = {
    "version": 1, "theme": "dark",
    "completed": {L + "lesson-1.1": "2026-12-14T15:20:00.000Z"},
    "positions": {}, "last": L + "lesson-1.2",
    "answers": {L + "exercise-01": {"status": "draft", "values": {
        "1": "Synthetic answer: an AI workspace that connects models, agents and tools.",
        "2": "Synthetic answer: avoiding lock-in to a single provider."}}},
    "notes": [
        {"id": "synthetic-1", "title": "Synthetic: ACP vs MCP", "body": "Synthetic sample note. ACP connects a client to an agent; MCP connects apps to tools.",
         "category": "Technical concept", "scope": L + "lesson-1.1", "created": "2026-12-15T09:00:00.000Z", "modified": "2026-12-15T10:30:00.000Z"},
        {"id": "synthetic-2", "title": "Synthetic: question for review", "body": "Synthetic sample question about local-first storage.",
         "category": "Question", "scope": "general", "created": "2026-12-13T09:00:00.000Z", "modified": "2026-12-13T09:00:00.000Z"},
        {"id": "synthetic-3", "title": "Synthetic: article angle", "body": "Synthetic sample article idea.",
         "category": "Article idea", "scope": "session-01", "created": "2026-12-12T09:00:00.000Z", "modified": "2026-12-12T09:00:00.000Z"},
    ],
}
VIEWS = [
    ("dashboard", "#dashboard"), ("library", "#library"),
    ("lesson", "#lesson/" + L + "lesson-1.1"), ("lesson-table", "#lesson/" + L + "lesson-1.3"),
    ("exercise", "#exercise/" + L + "exercise-01"), ("notes", "#notes"),
    ("articles", "#articles"), ("settings", "#settings"),
]
with sync_playwright() as p:
    for engine in (p.chromium, p.webkit):
        browser = engine.launch()
        for width, height in ((390, 844), (768, 1024), (1440, 900)):
            for theme in ("dark", "light"):
                ctx = browser.new_context(viewport={"width": width, "height": height}, color_scheme=theme)
                seed = json.dumps({**SEED, "theme": theme})
                ctx.add_init_script("localStorage.setItem('thunderbolt-learning-v1', %s)" % json.dumps(seed))
                page = ctx.new_page()
                for name, hash_ in VIEWS:
                    page.goto(BASE + hash_)
                    page.wait_for_load_state("networkidle")
                    page.evaluate("document.fonts.ready")
                    overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
                    if overflow > 0:
                        print(f"OVERFLOW {overflow}px {engine.name} {width} {theme} {name}")
                    page.screenshot(path=str(OUT / f"{engine.name}-{width}-{theme}-{name}.png"), full_page=True)
                if width <= 820:
                    page.goto(BASE + "#library")
                    page.get_by_role("button", name="Toggle navigation").click()
                    page.wait_for_timeout(350)
                    page.screenshot(path=str(OUT / f"{engine.name}-{width}-{theme}-drawer.png"))
                ctx.close()
        browser.close()
print(f"Captured screenshots in {OUT}")
