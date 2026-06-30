## 2024-05-24 - Uncontrolled setTimeouts in Scroll Handlers
**Learning:** `setTimeout` loops triggered inside high-frequency event handlers (like `scroll`) can severely flood the event loop and cause massive performance degradation if they are not guarded by a state tracking mechanism, causing redundant executions.
**Action:** Always add a state tracking mechanism (e.g., adding a 'pending' class or boolean flags like `isPortfolioAppeared`) when queuing asynchronous operations like `setTimeout` inside high-frequency event handlers to prevent redundant executions.
