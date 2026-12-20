"""Smoke-test each project and prepare a draft without publishing anything."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1] / "docs"
items = json.loads((root / "projects.json").read_text(encoding="utf-8"))
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as p:
    Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    browser = p.chromium.launch(channel="chrome")
    try:
        for width in [1366, 390]:
            page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(url)
            expect(page.locator(".card")).to_have_count(len(items))
            assert page.evaluate("document.body.scrollWidth <= innerWidth")
            for item in items:
                slug = item["id"]
                page.locator(f'.card[href="#project/{slug}"]').click()
                expect(page.locator("#detail-title")).to_have_text(item["title"])
                assert page.locator("dialog").evaluate("el=>el.scrollWidth <= el.clientWidth + 1")
                lab = item.get("lab")
                if lab == "retail":
                    page.locator("#rebuild").click()
                    expect(page.locator("#retail-report")).to_contain_text("matches")
                    page.locator("#fix").check()
                    page.locator("#rebuild").click()
                    expect(page.locator("#retail-report")).to_contain_text("₹990")
                elif lab == "payflow":
                    page.locator("#refund").press("Home")
                    expect(page.locator("#numbers")).to_contain_text("982.30")
                elif lab == "fleetpulse":
                    page.locator("#delay").press("ArrowRight")
                    expect(page.locator("#classification")).to_contain_text("Quarantine")
                elif lab == "quickmart":
                    page.locator("#read").click()
                    page.locator("#late").click()
                    page.locator("#read").click()
                    expect(page.locator("#feedReport")).to_contain_text("predates")
                elif lab == "crm":
                    for channel in page.locator(".chips button").all():
                        channel.click()
                    expect(page.locator("#cohort")).to_contain_text("at least one")
                page.get_by_role("button", name="Close project").click()
                expect(page.locator("dialog")).not_to_be_visible()
            page.goto(url + "editor.html")
            page.locator("#picker").select_option("0")
            page.locator("button[type=submit]").click()
            expect(page.locator("#json")).to_be_visible()
            assert json.loads(page.locator("#json").input_value()) == items
            assert page.evaluate("document.body.scrollWidth <= innerWidth")
            assert not errors, errors
            page.close()
            print(f"Checked {width}px projects and editor")
    finally:
        browser.close()
        server.shutdown()
