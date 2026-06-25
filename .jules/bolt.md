
## 2024-05-18 - Caching Selectors and State Tracking in High-Frequency Events
**Learning:** In codebases heavily reliant on jQuery for scroll effects (like the parallax examples here), recalculating DOM queries inside `.scroll()` events causes significant layout thrashing. Furthermore, triggering `setTimeout` calls repeatedly within a scroll handler when a threshold is met floods the event loop, severely degrading performance.
**Action:** Always extract static jQuery selectors (`$('.selector')`) into cached variables outside the event handler. When triggering animations or asynchronous events based on a scroll threshold, use a state tracking flag (e.g., `isPortfolioAppeared`) to ensure the logic runs exactly once instead of on every subsequent scroll event.
