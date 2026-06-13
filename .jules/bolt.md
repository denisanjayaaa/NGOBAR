## 2023-10-27 - Redundant DOM Traversals and Event Loop Flooding on Scroll
**Learning:** High-frequency event handlers like `scroll` can cause severe performance bottlenecks if they repeatedly query the DOM (e.g., `$('.selector')`) or unconditionally queue asynchronous operations (e.g., `setTimeout` inside loops).
**Action:** Cache jQuery selectors outside of event handlers. Implement a state tracking mechanism (like a `pending` class) to prevent queuing duplicate asynchronous operations on repeated event triggers.
