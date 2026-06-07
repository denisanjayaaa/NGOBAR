## 2023-10-27 - Preventing Event Loop Flooding on Scroll
**Learning:** High-frequency events like `scroll` can flood the event loop if they repeatedly queue asynchronous operations like `setTimeout` inside DOM iteration loops without proper state tracking.
**Action:** When queuing async actions in high-frequency event handlers, use a state flag (e.g., a boolean variable like `isPortfolioShown` or adding a 'pending' CSS class) to ensure the operation is only queued once per element.
