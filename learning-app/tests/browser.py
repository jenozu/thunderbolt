"""Browser acceptance checks. Run against npm start on loopback."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:3000/"
OUT = Path("test-artifacts")
OUT.mkdir(exist_ok=True)
with sync_playwright() as p:
    for engine in (p.chromium, p.webkit):
        browser = engine.launch()
        for width, height in ((390, 844), (768, 1024), (1440, 900)):
            page = browser.new_page(viewport={"width": width, "height": height}, accept_downloads=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(BASE)
            expect(page.get_by_role("heading", name="Welcome to your learning hub")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-dashboard.png"), full_page=True)
            page.get_by_role("link", name="Open lesson").click()
            expect(page.get_by_role("heading", name="What is Thunderbolt?")).to_be_visible()
            img = page.locator("figure img").first
            expect(img).to_be_visible()
            assert img.evaluate("(img) => img.complete && img.naturalWidth > 0")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-lesson.png"), full_page=True)
            page.get_by_role("button", name="Mark lesson complete").click()
            page.reload()
            expect(page.get_by_role("button", name="Completed — undo")).to_be_visible()
            page.get_by_role("button", name="Completed — undo").click()
            page.get_by_role("link", name="Next lesson").click()
            expect(page.get_by_role("heading", name="Three pillars")).to_be_visible()
            page.get_by_role("link", name="Next lesson").click()
            expect(page.get_by_role("heading", name="Features versus benefits")).to_be_visible()
            expect(page.locator("table")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.get_by_role("link", name="Open exercise").click()
            page.locator("[data-question]").first.fill("Synthetic test response")
            page.reload()
            expect(page.locator("[data-question]").first).to_have_value("Synthetic test response")
            for field in page.locator("[data-question]").all():
                field.fill("Synthetic test response")
            expect(page.locator("#exercise-status")).to_have_text("answered")
            page.get_by_role("button", name="Mark submitted").click()
            expect(page.locator("#exercise-status")).to_have_text("submitted")
            page.get_by_role("button", name="Mark reviewed").click()
            expect(page.locator("#exercise-status")).to_have_text("reviewed")
            with page.expect_download():
                page.get_by_role("button", name="Export Markdown").click()
            page.goto(BASE + "#notes")
            page.get_by_label("Title", exact=True).fill("Synthetic note")
            page.get_by_label("Note", exact=True).fill("Sample note")
            page.get_by_role("button", name="Save note").click()
            expect(page.get_by_role("heading", name="Synthetic note")).to_be_visible()
            page.get_by_role("button", name="Edit", exact=True).click()
            page.get_by_label("Title", exact=True).fill("Updated note")
            page.get_by_role("button", name="Save note").click()
            page.get_by_label("Search saved notes").fill("Updated")
            expect(page.get_by_role("heading", name="Updated note")).to_be_visible()
            page.goto(BASE + "#settings")
            page.get_by_label("Theme").select_option("dark")
            expect(page.locator("html")).to_have_attribute("data-theme", "dark")
            with page.expect_download() as download:
                page.get_by_role("button", name="Export JSON backup").click()
            backup = download.value.path()
            page.once("dialog", lambda dialog: dialog.dismiss())
            page.get_by_role("button", name="Reset all learning data").click()
            assert page.evaluate("JSON.parse(localStorage.getItem('thunderbolt-learning-v1')).notes.length") == 1
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_role("button", name="Reset all learning data").click()
            assert page.evaluate("JSON.parse(localStorage.getItem('thunderbolt-learning-v1')).notes.length") == 0
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_label("Import JSON backup").set_input_files(str(backup))
            expect(page.locator("html")).to_have_attribute("data-theme", "dark")
            assert page.evaluate("JSON.parse(localStorage.getItem('thunderbolt-learning-v1')).notes.length") == 1
            page.goto(BASE + "#articles")
            expect(page.get_by_role("heading", name="A01 — Can You Use Your Existing AI Subscriptions with Thunderbolt?")).to_be_visible()
            page.goto(BASE + "#library")
            if width <= 820:
                page.get_by_role("button", name="Toggle navigation").click()
                expect(page.get_by_role("navigation")).to_be_visible()
                page.keyboard.press("Escape")
                expect(page.get_by_role("navigation")).not_to_be_visible()
            # Expanded curriculum: discover actual generated content; verify every route.
            curriculum = page.evaluate("async () => (await import('/content.js')).default.sessions")
            core = [s for s in curriculum if not s.get("optional")]
            optional = [s for s in curriculum if s.get("optional")]
            assert len(core) == 10 and len(optional) == 1
            assert sum(len(m["lessons"]) for s in core for m in s["modules"]) == 45
            page.goto(BASE + "#library")
            expect(page.get_by_role("heading", name="Optional Track B — Product innovation and engineering")).to_be_visible()
            page.get_by_label("Search lessons").fill("parent-child context boundaries")
            expect(page.locator("#library-results").get_by_text("Design explicit parent-child context boundaries", exact=True)).to_be_visible()
            for s in curriculum:
                for m in s["modules"]:
                    for lesson in m["lessons"]:
                        page.goto(BASE + "#lesson/" + lesson["id"])
                        expect(page.get_by_role("heading", name=lesson["title"], exact=True)).to_be_visible()
                        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (engine.name, width, lesson["id"])
                        # Optional discussion diagrams are intentionally collapsed by default.
                        # Exercise the actual disclosure control before checking all images.
                        discussion = page.locator("main details.discussion")
                        if discussion.count():
                            expect(discussion).not_to_have_attribute("open", "")
                            discussion.locator("summary").click()
                            expect(discussion).to_have_attribute("open", "")
                        for image in page.locator("main img").all():
                            image.scroll_into_view_if_needed()
                            expect(image).to_be_visible()
                            page.wait_for_function("(img) => img.complete && img.naturalWidth > 0", arg=image.element_handle())
                    for exercise in m["exercises"]:
                        page.goto(BASE + "#exercise/" + exercise["id"])
                        expect(page.get_by_role("heading", name=exercise["title"], exact=True)).to_be_visible()
                        expect(page.locator("[data-question]")).to_have_count(len(exercise["questions"]))
            # Core progression must not silently continue into the optional track.
            last = core[-1]["modules"][-1]["lessons"][-1]
            page.goto(BASE + "#lesson/" + last["id"])
            expect(page.get_by_role("link", name="Back to library")).to_be_visible()
            first_optional = optional[0]["modules"][0]["lessons"][0]
            page.goto(BASE + "#lesson/" + first_optional["id"])
            expect(page.get_by_role("link", name="← Library", exact=False)).to_be_visible()
            # Optional completion is persisted but does not change the core count.
            page.get_by_role("button", name="Mark lesson complete").click()
            page.goto(BASE + "#dashboard")
            expect(page.get_by_text("0 of 45 lessons · 0%", exact=True).first).to_be_visible()
            page.goto(BASE + "#lesson/" + first_optional["id"])
            expect(page.get_by_role("button", name="Completed — undo")).to_be_visible()
            page.get_by_role("button", name="Completed — undo").click()
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-optional-lesson.png"), full_page=True)
            page.goto(BASE + "#library")
            # Content Studio: end-to-end private editorial workflows at every viewport.
            page.goto(BASE + "#studio")
            expect(page.get_by_role("heading", name="Content Studio", exact=True)).to_be_visible()
            expect(page.locator(".studio-metrics").get_by_text("42", exact=True)).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-studio-dashboard.png"), full_page=True)
            page.goto(BASE + "#studio/ideas")
            page.get_by_label("Search topics").fill("Existing AI Subscriptions")
            expect(page.locator("#studio-results").get_by_text("Can You Use Your Existing AI Subscriptions with Thunderbolt?", exact=True)).to_be_visible()
            page.locator("#studio-results").get_by_role("link", name="Open", exact=True).click()
            page.get_by_role("button", name="Bookmark", exact=True).click()
            page.get_by_label("Research notes", exact=True).fill("Synthetic research")
            page.reload()
            expect(page.get_by_label("Research notes", exact=True)).to_have_value("Synthetic research")
            page.get_by_role("link", name="Develop content").click()
            page.get_by_role("button", name="Preview framework").click()
            expect(page.locator("#studio-template-output")).to_contain_text("deterministic template")
            page.get_by_role("button", name="Create editable draft").click()
            expect(page.get_by_role("heading", name="Markdown editor and preview")).to_be_visible()
            page.get_by_label("Markdown (auto-saved)").fill("# Synthetic draft\n\n**Safe** content <script>alert(1)</script>")
            expect(page.locator("#studio-preview")).to_contain_text("Synthetic draft")
            assert page.locator("#studio-preview script").count() == 0
            page.get_by_label("Proposed production date").fill("2026-12-20")
            page.get_by_label("Portfolio candidate").check()
            page.reload()
            expect(page.get_by_label("Markdown (auto-saved)")).to_have_value("# Synthetic draft\n\n**Safe** content <script>alert(1)</script>")
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_label("Stage", exact=True).select_option("Approved for publication")
            expect(page.get_by_label("Stage", exact=True)).to_have_value("Drafting")
            page.get_by_label("Stage", exact=True).select_option("Technical review")
            expect(page.get_by_label("Stage", exact=True)).to_have_value("Technical review")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-studio-editor.png"), full_page=True)
            with page.expect_download():
                page.get_by_role("button", name="Export Markdown", exact=True).click()
            page.goto(BASE + "#studio/calendar")
            expect(page.locator("#studio-schedule")).to_contain_text("2026-12-20")
            page.goto(BASE + "#studio/portfolio")
            expect(page.get_by_text("0 / 9 readiness checks completed")).to_be_visible()
            page.goto(BASE + "#studio/visuals")
            expect(page.locator(".studio-figure svg")).to_have_count(5)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-studio-visuals.png"), full_page=True)
            # Publisher remains manual: no credentials or platform request.
            page.goto(BASE + "#studio/publisher")
            expect(page.get_by_role("heading", name="Publisher", exact=True)).to_be_visible()
            page.get_by_role("button", name="Create post", exact=True).first.click()
            page.get_by_label("Internal title").fill("Synthetic social post")
            page.get_by_label("Post text / caption").fill("A private educational test")
            page.get_by_label("Proposed publication time (device local)").fill("2099-01-10T09:00")
            page.get_by_role("button", name="Save changes", exact=True).click()
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_role("button", name="Approve post", exact=True).click()
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_role("button", name="Schedule manual reminder", exact=True).click()
            expect(page.get_by_role("heading", name="Synthetic social post", exact=True)).to_be_visible()
            page.reload()
            expect(page.get_by_text("LinkedIn · Scheduled manually", exact=True)).to_be_visible()
            page.goto(BASE + "#studio/publisher")
            expect(page.get_by_role("link", name="Synthetic social post", exact=True)).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            with page.expect_download():
                page.get_by_role("button", name="Export calendar reminders").click()
            page.screenshot(path=str(OUT / f"{engine.name}-{width}-studio-publisher.png"), full_page=True)
            page.goto(BASE + "#studio/data")
            with page.expect_download() as studio_download:
                page.get_by_role("button", name="Export Studio JSON").click()
            studio_backup = studio_download.value.path()
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_role("button", name="Reset Studio data").click()
            assert page.evaluate("JSON.parse(localStorage.getItem('thunderbolt-studio-v1')).drafts.length") == 0
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_label("Import Studio JSON or a draft JSON").set_input_files(str(studio_backup))
            page.wait_for_function("JSON.parse(localStorage.getItem('thunderbolt-studio-v1')).drafts.length === 1")
            assert page.evaluate("JSON.parse(localStorage.getItem('thunderbolt-learning-v1')).notes.length") == 1
            page.goto(BASE + "#library")
            page.keyboard.press("Tab")
            assert not errors, errors
            page.close()
        browser.close()
print("Chromium and WebKit browser acceptance checks completed at 390/768/1440px.")
