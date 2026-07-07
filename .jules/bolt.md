## 2024-07-07 - Preventing event loop flooding in scroll handlers
**Learning:** Queuing asynchronous animations (like `setTimeout`) inside unthrottled, high-frequency event handlers (like `scroll`) without state checks can flood the event loop and trigger the animations repeatedly.
**Action:** When triggering one-off animations from scroll events, use a state tracking mechanism (e.g. a boolean flag `isPortfolioVisible = false` initialized to true once crossed) to prevent redundant executions on every scroll tick.
