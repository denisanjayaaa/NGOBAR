## 2024-06-17 - Prevent redundant setTimeout calls in scroll events
**Learning:** Found an issue where `setTimeout` operations were repeatedly queued inside a high-frequency scroll event listener without state tracking. This leads to flooding the event loop and degraded scroll performance.
**Action:** Always add a state tracking mechanism (like a boolean flag) before queuing asynchronous functions inside high-frequency event listeners to ensure they are triggered only once per intended condition. Also cached jQuery selectors to avoid repeating DOM queries in the scroll handler.
