## 2024-05-18 - Prevent Event Loop Flooding in Scroll Handlers
**Learning:** Found a critical performance bottleneck where asynchronous `setTimeout` operations were queued repeatedly inside a high-frequency `scroll` event handler without any state tracking, causing severe event loop flooding and unnecessary re-renders.
**Action:** Always introduce a state tracking mechanism (like an `isLoaded` boolean flag or checking for an added class) when queuing animations or asynchronous tasks within unthrottled, high-frequency events (like scroll or resize) to prevent redundant executions.
