## 2024-06-22 - Repeated DOM Queries and SetTimeout in Scroll Event
**Learning:** Found a specific anti-pattern in the parallax project where jQuery DOM queries and nested `setTimeout` are repeatedly queued during high-frequency scroll events, which can cause severe performance issues.
**Action:** Always cache DOM elements outside scroll event handlers and use state tracking variables (like a boolean flag) to trigger once-only animations in scroll event listeners.
