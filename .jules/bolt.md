
## 2024-05-31 - [Event Loop Flooding in Scroll Handlers]
**Learning:** Found a severe performance bottleneck specific to this codebase's architecture where `setTimeout` calls were placed inside a `$(window).scroll` event handler's `.each` loop without any state tracking. Because the `scroll` event fires many times a second, scrolling past the threshold repeatedly queued thousands of identical timeouts, flooding the JavaScript event loop and degrading performance.
**Action:** When implementing asynchronous or delayed behaviors (like `setTimeout`) inside high-frequency events, always implement a state lock (e.g., adding a `pending` class or flag) to ensure the operation is only queued once per element.
