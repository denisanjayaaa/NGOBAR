import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('http://localhost:8000')

        # Take a screenshot of the initial page load
        await page.screenshot(path='screenshot_initial.png')
        print("Initial screenshot taken.")

        # Scroll down to trigger parallax and portfolio animation
        await page.evaluate('window.scrollBy(0, 800)')
        await page.wait_for_timeout(1000) # Wait for animation to finish

        # Take a screenshot after scrolling
        await page.screenshot(path='screenshot_scrolled.png')
        print("Scrolled screenshot taken.")

        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())
