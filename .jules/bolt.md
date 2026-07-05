## 2024-10-27 - [State tracking in scroll events]
**Learning:** High-frequency event handlers like scroll events can cause redundant operations, such as triggering loops with `setTimeout` unnecessarily if the state isn't tracked. Caching jQuery selectors outside of the scroll event handler also improves performance.
**Action:** Use a boolean flag or a tracking mechanism when adding timeouts inside scroll event listeners to prevent event loop flooding, and cache jQuery selectors to prevent unnecessary DOM traversals.
