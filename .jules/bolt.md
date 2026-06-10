## 2024-06-10 - Optimizing high-frequency scroll events
**Learning:** High-frequency event handlers like scroll often suffer from performance bottlenecks due to redundant DOM traversals with jQuery selectors and queuing redundant async operations (like setTimeout) without state checking.
**Action:** Always cache jQuery selectors outside of the event handler loop. Introduce a state tracking mechanism (e.g., checking/adding a 'pending' class) when scheduling asynchronous operations within these events to prevent event loop flooding.
