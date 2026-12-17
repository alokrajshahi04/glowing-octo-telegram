"""Verify an actual custom interval, tab refresh recovery, and history on static web."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
from playwright.sync_api import expect, sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
    def translate_path(self, path):
        requested = Path(super().translate_path(path))
        if not requested.exists() and requested.with_suffix(".html").exists():
            return str(requested.with_suffix(".html"))
        return str(requested)

dist = Path(__file__).resolve().parents[1] / "dist"
assert (dist / "index.html").is_file(), "Build the Expo web dist first"
http = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(dist)))
Thread(target=http.serve_forever, daemon=True).start()
origin = f"http://127.0.0.1:{http.server_port}/"
key = "cyberfit:interval-checkpoint:v1"

try:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        for width in (390, 1280):
            page = browser.new_page(viewport={"width":width,"height":900})
            errors=[]
            page.set_default_timeout(8000)
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin) else (errors.append("Unexpected external request"), r.abort()))
            page.goto(origin)
            def button(label):
                return page.get_by_role("button", name=label, exact=True)
            def checkpoint():
                return page.evaluate("(key) => sessionStorage.getItem(key)", key)
            page.get_by_text("Open Interval Deck", exact=True).click()
            page.get_by_label("Rounds", exact=True).fill("2")
            page.get_by_label("Work seconds", exact=True).fill("4")
            page.get_by_label("Rest seconds", exact=True).fill("3")
            page.clock.install()
            button("Start intervals").click()
            page.clock.fast_forward(4400)
            expect(page.get_by_text("Rest interval", exact=True)).to_be_visible()
            page.reload()
            expect(page.get_by_text("Paused · Rest interval", exact=True)).to_be_visible()
            expect(page.get_by_text("Restored from this tab.", exact=False)).to_be_visible()
            if os.getenv("SCREENSHOTS"):
                page.screenshot(path=os.path.join(os.environ["SCREENSHOTS"], f"CyberFit-{width}.png"))
            before = json.loads(checkpoint())["elapsed"]
            page.clock.fast_forward(20000)
            expect(page.get_by_text("Paused · Rest interval", exact=True)).to_be_visible()
            assert json.loads(checkpoint())["elapsed"] == before
            button("Resume intervals").click()
            page.clock.fast_forward(8000)
            expect(page.get_by_text("Session complete", exact=True)).to_be_visible()
            button("Review session").click()
            expect(page.get_by_text("00:00:08", exact=True)).to_be_visible()
            assert checkpoint() is None
            button("Save session").click()
            expect(page.get_by_text("Interval session", exact=True)).to_be_visible()
            page.reload()
            expect(page.get_by_text("Interval session", exact=True)).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert not errors, errors
            page.close()
            print(f"Passed: custom timer, refresh recovery, exact 8s, save and reload at {width}px")
        browser.close()
finally:
    http.shutdown()
