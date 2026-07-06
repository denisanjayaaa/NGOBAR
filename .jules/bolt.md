
## 2024-07-26 - High-Frequency Event Handler Optimizations
**Learning:** Found an anti-pattern in the codebase where jQuery DOM traversals and offset calculations were being performed directly inside `$(window).scroll()` event handlers. Additionally, asynchronous operations (`setTimeout`) inside the scroll handler lacked a state flag, causing severe event loop flooding as timeouts were queued on every scroll tick.
**Action:** When working on similar static HTML/jQuery projects, always cache DOM selectors outside high-frequency event handlers. Also, when queuing async operations inside a scroll event, ensure you use a state tracking mechanism (like a boolean flag) to prevent redundant executions.
