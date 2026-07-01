## 2024-07-01 - Prevent Event Loop Flooding in Scroll Handlers

**Learning:** When dealing with asynchronous operations like `setTimeout` inside high-frequency event handlers such as `scroll` (common in parallax implementations), you run a major risk of event loop flooding. If a scroll triggers continuously, the `setTimeout` blocks get queued repeatedly.
**Action:** Use a state tracking mechanism, like a boolean flag (`portfolioAnimated` in this case), to track if the asynchronous animation sequence has already been triggered to prevent redundant execution and save processing power during scrolling.
