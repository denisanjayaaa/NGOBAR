## 2026-05-19 - Prevent duplicate timeouts in high-frequency events
**Learning:** Calling `setTimeout` directly inside a high-frequency event like `scroll` without state checking can flood the event loop, causing poor page performance.
**Action:** Always add a state tracking mechanism (like a `pending` class or a boolean variable) to ensure that asynchronous operations like `setTimeout` triggered inside high-frequency events are not queued redundantly.
