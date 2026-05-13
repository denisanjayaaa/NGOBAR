## 2024-05-14 - Optimize high-frequency scroll events
**Learning:** Found redundant jQuery selector lookups and unbounded `setTimeout` queuing inside a `$(window).scroll()` event. This is a common performance anti-pattern that floods the event loop and impacts rendering performance.
**Action:** Cache jQuery selectors outside of high-frequency event handlers. Use a state tracking flag when queuing async operations (like `setTimeout`) inside scroll handlers to prevent redundant execution and event loop flooding.
