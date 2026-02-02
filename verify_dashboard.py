from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            print("Navigating to http://localhost:8081")
            page.goto("http://localhost:8081", timeout=120000)

            # Wait for content
            print("Waiting for content...")
            # We look for "WELCOME_BACK" which is in the dashboard
            page.wait_for_selector("text=WELCOME_BACK", timeout=60000)

            # Take screenshot
            print("Taking screenshot...")
            page.screenshot(path="dashboard.png")
            print("Screenshot saved to dashboard.png")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
