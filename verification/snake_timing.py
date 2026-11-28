"""Exercise the real animation controller at 60 and 144 Hz without global game state."""
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.add_init_script('''
      window.requestAnimationFrame = callback => { window.__scheduledFrame = callback; return 1; };
      window.cancelAnimationFrame = () => {};
      const fill = CanvasRenderingContext2D.prototype.fillRect;
      CanvasRenderingContext2D.prototype.fillRect = function(x,y,w,h) { if (this.fillStyle === '#0066cc') window.__headX = (x - 2) / 20; return fill.call(this,x,y,w,h); };
    ''')
    page.goto('http://127.0.0.1:8080/task6/')
    page.wait_for_function('typeof window.__scheduledFrame === "function"')
    result = page.evaluate('''async () => {
      function simulate(fps) {
        document.querySelector('#restart').click();
        for (let i = 0; i <= fps; i++) window.__scheduledFrame(i * 1000 / fps);
        return window.__headX;
      }
      return { at60: simulate(60), at144: simulate(144) };
    }''')
    assert result['at60'] == result['at144'] == 11, result
    print('PASS: actual controller produces six moves per second at 60 and 144 Hz.', result)
    browser.close()
