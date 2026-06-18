
## 2024-06-18 - Prevent Event Loop Flooding in Scroll Handlers
**Learning:** Unguarded `setTimeout` calls within high-frequency event handlers (like scroll events) can severely flood the event loop, causing massive performance degradation, especially when combined with redundant jQuery DOM traversals on every event tick.
**Action:** Always cache DOM elements outside of high-frequency event handlers. Always implement state tracking (e.g., boolean flags) to ensure one-time asynchronous effects (like staggered animation reveal queues using `setTimeout`) are only executed once when their triggering condition is met, instead of on every subsequent event tick.
