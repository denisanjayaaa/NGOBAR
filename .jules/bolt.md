## 2024-06-14 - Scroll Event Optimization

**Learning:** This codebase frequently binds animations (like parallax and class toggling) to the `$(window).scroll()` event. Doing raw DOM queries (e.g., `$('.jumbotron img')` or `$('.portfolio')`) and repeatedly queueing asynchronous tasks (e.g., `setTimeout()`) inside this high-frequency event causes severe main thread blocking, event loop flooding, and redundant repaints.

**Action:** Always cache jQuery selectors outside the scroll event listener. When conditionally queueing animations based on scroll position, use a state tracking flag (e.g., `isPortfolioAnimated = true`) to ensure the animation logic is only executed once.
