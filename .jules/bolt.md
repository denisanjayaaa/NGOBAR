## 2024-05-18 - Avoid unnecessary DOM traversals in high-frequency event handlers
**Learning:** High-frequency event handlers like `scroll` can cause significant performance bottlenecks if they repeatedly traverse the DOM to find elements.
**Action:** Cache jQuery selectors in variables outside of the event handler to minimize redundant DOM traversals.
