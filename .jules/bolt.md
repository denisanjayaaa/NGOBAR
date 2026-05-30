## 2024-05-30 - Caching jQuery selectors & throttling timeouts in scroll handlers
**Learning:** High-frequency event handlers like `scroll` can easily become performance bottlenecks and flood the event loop if they query the DOM repeatedly and launch multiple `setTimeout` callbacks per scroll event.
**Action:** Always cache jQuery DOM selectors into variables outside high-frequency event handlers. Use a state tracking mechanism (e.g., a boolean flag like `isAnimated`) to ensure that asynchronous operations like `setTimeout` triggered by a scroll position are only queued once.
