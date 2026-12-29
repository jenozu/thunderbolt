"""Repeat the Lesson 3 and 4 walkthrough in a local Thunderbolt build.

Needs: the app at http://localhost:1421 and recorder.mjs at port 18993.
Usage: python3 walkthrough.py <output-folder> [--with-key]
--with-key stores the dummy value "not-a-real-key" on the connection. In the
version tested, that makes the app use its other built-in agent route.
"""
import sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
with_key = "--with-key" in sys.argv
APP = "http://localhost:1421"

def send(page, text):
    box = page.locator("[contenteditable=true]:visible, textarea:visible").last
    box.click(); page.keyboard.type(text); time.sleep(1); page.keyboard.press("Enter"); time.sleep(12)

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-proxy-server"])
    page = browser.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=1.5,
                            locale="en-CA", timezone_id="America/Toronto")
    page.set_default_timeout(20000)
    page.goto(APP + "/chats/new"); page.get_by_text("Connect your AI").wait_for(timeout=60000)
    page.screenshot(path=out / "01-empty.png")

    page.goto(APP + "/settings/connections")
    page.get_by_role("button", name="Add connection").click()
    page.get_by_text("OpenAI-compatible model provider").click()
    page.fill("#connection-name", "My computer")
    page.fill("#connection-url", "http://localhost:18993/v1")
    if with_key: page.fill("#connection-api-key", "not-a-real-key")
    page.get_by_role("button", name="Continue").click(); time.sleep(4)

    page.goto(APP + "/settings/models")
    page.get_by_role("button", name="Add Model").click(); time.sleep(1)
    page.get_by_role("combobox").first.click()
    page.get_by_role("option", name="My computer").click(); time.sleep(2)
    page.get_by_text("Choose models").click()
    page.get_by_role("option").first.click(); page.keyboard.press("Escape")
    page.get_by_role("button", name="Add models").click(); time.sleep(4)

    page.goto(APP + "/settings/skills")
    page.get_by_role("button", name="New Skill").first.click()
    page.fill("#skill-label", "Volunteer Update"); page.fill("#skill-slug", "volunteer-update")
    page.fill("#skill-description", "Use when I ask for a message to our volunteers about schedules, events or changes.")
    page.fill("#skill-instruction", "Write a short message to volunteers. Lead with what changed, then what they need to do, then who to contact. Under 120 words. Friendly, no exclamation marks.")
    page.get_by_role("button", name="Create", exact=True).click(); time.sleep(3)

    page.goto(APP + "/chats/new")
    page.get_by_role("button", name="Project options").click(); time.sleep(1)
    page.get_by_text("New project").last.click()
    page.get_by_placeholder("Project name").fill("Tool Library")
    page.get_by_role("button", name="Create", exact=True).click(); time.sleep(3)
    page.get_by_text("Tool Library").first.click(button="right")
    page.get_by_role("menuitem", name="Edit").first.click(); time.sleep(1)
    page.fill("#edit-project-instructions", "We are a volunteer-run tool library. Write in Canadian English. Use plain language. Never include a member's full name in anything you draft.")
    page.get_by_role("button", name="Save changes").click(); time.sleep(2)
    page.get_by_text("Tool Library").first.click(button="right")
    page.get_by_role("menuitem", name="New chat").click(); time.sleep(3)

    send(page, "Draft a note to volunteers: Saturday drop-off now starts at 10 a.m.")
    page.screenshot(path=out / "02-first-reply.png")
    send(page, "Make it shorter.")
    page.screenshot(path=out / "03-follow-up.png")
    print(page.inner_text("body")[-500:])
    browser.close()
