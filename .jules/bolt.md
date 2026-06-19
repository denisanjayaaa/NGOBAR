## 2024-06-20 - [Redundant Async Queuing in Scroll Event]
**Learning:** Found an anti-pattern in the codebase where asynchronous operations (`setTimeout`) were being repetitively queued inside high-frequency event handlers like window scroll. This can cause event loop flooding and significant browser lag.
**Action:** Use a state tracking mechanism, such as adding a boolean flag or a 'pending' class, to prevent redundant executions of asynchronous operations within high-frequency loops and events.
