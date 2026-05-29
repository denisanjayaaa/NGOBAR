## 2024-05-29 - Optimize scroll event handler DOM queries and timeouts
**Learning:** High-frequency events like `scroll` can severely degrade performance if they contain redundant DOM queries (e.g., repeatedly calling `$('.selector')`) or unbound asynchronous operations (like queuing thousands of `setTimeout` callbacks).
**Action:** Always cache jQuery selectors outside of scroll handlers. Use state tracking (like adding a `pending` class or checking an `isAnimating` flag) to prevent redundant executions and event loop flooding during fast scrolling.
