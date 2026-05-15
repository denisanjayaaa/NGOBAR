## 2024-05-15 - Unoptimized Scroll Handlers

**Learning:** This codebase (like many older jQuery sites) frequently attaches heavy operations and animations to the `window.scroll` event without any throttling, debouncing, or state checks. This is a massive performance bottleneck because scroll events fire dozens of times per second. In `3. parallax/js/script.js`, not only are DOM elements queried on *every single scroll event*, but a loop setting multiple `setTimeout` calls is triggered repeatedly once a scroll threshold is passed, flooding the event loop and potentially causing significant jank.

**Action:** Whenever optimizing high-frequency events (like `scroll` or `resize`), always cache jQuery selectors outside the event handler. Additionally, use state tracking (e.g., adding a class or a boolean flag) to ensure expensive operations or asynchronous queues (like `setTimeout` or `requestAnimationFrame`) are only executed once when a condition is met, not repeatedly.
