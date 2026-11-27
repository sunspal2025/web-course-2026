"""Exercise the real animation controller at 60 and 144 Hz without global game state."""
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.add_init_script('''
      window.requestAnimationFrame = callback => { window.__scheduledFrame = callback; return 1; };
      window.cancelAnimationFrame = () => {};
    ''')
    page.goto('http://127.0.0.1:8080/task6/')
    page.wait_for_function('typeof window.__scheduledFrame === "function"')
    result = page.evaluate('''async () => {
      const { SnakeView } = await import('/task6/view.mjs');
      // Observe rendered output, without adding debug exports to production code.
      SnakeView.prototype.draw = model => { window.__headX = model.snake[0].x; };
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
