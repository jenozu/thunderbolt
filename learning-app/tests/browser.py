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
            page.keyboard.press("Tab")
            assert not errors, errors
            page.close()
        browser.close()
print("Chromium and WebKit browser acceptance checks completed at 390/768/1440px.")
