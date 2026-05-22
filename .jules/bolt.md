## 2026-05-22 - [Optimizing Scroll Handlers & Timeouts]
**Learning:** Frequent events like scroll can unnecessarily query the DOM repeatedly, degrading performance. Furthermore, repeatedly creating setTimeout calls within these handlers without state checks causes massive queue build-up and blocks the main thread.
**Action:** Always cache jQuery selectors outside of high-frequency event handlers. For asynchronous operations within these handlers, introduce a state class (like 'pending') to ensure the operation is only queued once per element.
