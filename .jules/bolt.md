## 2024-06-27 - Scroll Event Loop Flooding
**Learning:** Attaching `setTimeout` calls within high-frequency events like `scroll` without state tracking leads to severe event loop flooding and redundant execution, as the condition may be met repeatedly while scrolling.
**Action:** Always use a state tracking mechanism (e.g., adding a 'pending' class or a boolean flag) when queuing asynchronous operations inside high-frequency event handlers to ensure they execute exactly once or as intended.
