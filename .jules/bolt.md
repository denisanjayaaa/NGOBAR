## 2026-05-14 - Scroll Event Handler Performance Bottleneck
**Learning:** Querying the DOM extensively and scheduling un-guarded `setTimeout` tasks inside high-frequency event handlers like `scroll` can lead to severe performance degradation, unnecessary re-evaluations, and event loop flooding.
**Action:** Cache jQuery DOM selectors outside of high-frequency event handlers. Implement state tracking (like a boolean flag or a CSS class check) when queuing asynchronous operations like `setTimeout` inside such handlers to prevent redundant executions.
