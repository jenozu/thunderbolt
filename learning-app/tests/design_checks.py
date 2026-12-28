"""Design-system acceptance checks. Run against `npm start` on loopback.

Covers: no horizontal scroll on any view, visible keyboard focus, reduced
motion, >=44px touch targets on phones, both themes, and conceptual labels on
every diagram. Uses synthetic localStorage data only.
"""
import json
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:3000/"
L = "session-01/module-01/"
SEED = {"version": 1, "theme": "dark", "completed": {L + "lesson-1.1": "2026-12-14T15:20:00.000Z"}, "positions": {}, "last": None,
        "answers": {}, "notes": [{"id": "synthetic-1", "title": "Synthetic note", "body": "Synthetic body.", "category": "Question",
                                  "scope": "general", "created": "2026-12-15T09:00:00.000Z", "modified": "2026-12-15T09:00:00.000Z"}]}
VIEWS = ["#dashboard", "#library", "#lesson/" + L + "lesson-1.1", "#lesson/" + L + "lesson-1.3",
         "#exercise/" + L + "exercise-01", "#exercises", "#notes", "#articles", "#ideas", "#ideas/I11", "#studio", "#studio/ideas", "#studio/idea/cs-01", "#studio/generate/cs-01/Article", "#studio/visuals", "#studio/calendar", "#studio/publisher", "#documentation", "#videos", "#wordbank", "#wordbank/mcp", "#settings",
         *["#roadmap" + v for v in ("", "/timeline", "/features", "/architecture", "/harness", "/prototypes", "/education", "/evidence", "/progress", "/feature/automatic-command-review", "/feature/mini-app-marketplace")]]

with sync_playwright() as p:
    for engine in (p.chromium, p.webkit):
        browser = engine.launch()
        for width, height in ((390, 844), (768, 1024), (1440, 900)):
            for theme in ("dark", "light"):
                ctx = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce")
                ctx.add_init_script("localStorage.setItem('thunderbolt-learning-v1', %s)" % json.dumps(json.dumps({**SEED, "theme": theme})))
                page = ctx.new_page()
                errors = []
                page.on("pageerror", lambda e: errors.append(str(e)))
                for view in VIEWS:
                    page.goto(BASE + view)
                    expect(page.locator("html")).to_have_attribute("data-theme", theme)
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (engine.name, width, view, "horizontal scroll", page.evaluate("Array.from(document.querySelectorAll('main *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,12).map(e=>[e.tagName,e.id,e.className?.baseVal||e.className,Math.round(e.getBoundingClientRect().right)])"))
                    # Theme tokens actually differ: dark background is dark, light is light.
                    lum = page.evaluate("""() => { const c = getComputedStyle(document.body).backgroundColor.match(/\\d+/g).map(Number);
                        return (0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]) / 255; }""")
                    assert (lum < 0.2) if theme == "dark" else (lum > 0.8), (theme, lum)
                # Representative later core and optional plates in both themes.
                for view in ("#lesson/session-08/module-01/lesson-8.1", "#lesson/track-b/module-03/lesson-11.6", "#lesson/track-b/module-05/lesson-11.9", "#lesson/track-c/module-02/lesson-2.6", "#lesson/track-c/module-03/lesson-3.1", "#lesson/track-c/module-05/lesson-5.3"):
                    page.goto(BASE + view)
                    page.reload()  # Render this lesson before listing images; lesson 11.9 has none.
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (engine.name, width, view, theme)
                    for img in page.locator("main img").all():
                        img.scroll_into_view_if_needed()
                        page.wait_for_function("(img) => img.complete && img.naturalWidth > 0", arg=img.element_handle())
                # Reduced motion disables transitions.
                assert page.evaluate("getComputedStyle(document.querySelector('button, .button')).transitionDuration.split(',').every(d => parseFloat(d) === 0)")
                # Keyboard focus is visible on links and buttons.
                page.goto(BASE + "#settings")
                for _ in range(3):
                    page.keyboard.press("Tab")
                outline = page.evaluate("(() => { const s = getComputedStyle(document.activeElement); return [s.outlineStyle, parseFloat(s.outlineWidth), document.activeElement.tagName]; })()")
                assert outline[0] != "none" and outline[1] >= 2, outline
                # Diagrams stay labelled conceptual / not official.
                for svg in ("product-identity-route", "workspace-mobile", "layers", "routes", "protocols", "billing"):
                    body = page.request.get(BASE + f"assets/diagrams/{svg}.svg", max_retries=2).text()  # Retries connection resets only.
                    assert ("Conceptual paths" in body and "external agent" in body.lower()) if svg == "product-identity-route" else ("CONCEPTUAL · NOT OFFICIAL" in body), svg
                if width <= 820:
                    page.goto(BASE + "#library")
                    small = page.evaluate("""() => [...document.querySelectorAll('#tabbar a, main button, main .button, main input, main select, #menu')]
                        .filter(e => e.offsetParent).map(e => [e.textContent.trim() || e.id || e.tagName, e.getBoundingClientRect().height])
                        .filter(([, h]) => h < 44)""")
                    assert not small, (engine.name, width, small)
                    page.get_by_role("button", name="Toggle navigation").click()
                    close = page.get_by_role("button", name="Close navigation")
                    expect(close).to_be_visible()
                    box = close.bounding_box()
                    assert box["width"] >= 44 and box["height"] >= 44, box
                    links = page.evaluate("[...document.querySelectorAll('#nav a')].map(a => a.getBoundingClientRect().height).filter(h => h < 44)")
                    assert not links, links
                    close.click()
                    expect(page.get_by_role("navigation")).not_to_be_visible()
                    expect(page.get_by_role("button", name="Toggle navigation")).to_be_focused()
                assert not errors, errors
                ctx.close()
        browser.close()
print("Design checks passed: Chromium and WebKit, 390/768/1440px, dark and light.")
