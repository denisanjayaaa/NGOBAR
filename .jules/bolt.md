## 2024-06-12 - Caching jQuery selectors and preventing setTimeout flooding in scroll handlers
**Learning:** High-frequency event handlers like `scroll` can cause significant performance bottlenecks if they contain redundant DOM queries or queue multiple asynchronous operations without state checks.
**Action:** Always cache DOM elements accessed inside high-frequency event handlers. When using `setTimeout` or other asynchronous queueing inside such handlers, introduce a state variable (e.g. `isPortfolioShown`) to ensure the operation is only queued once per required condition.
