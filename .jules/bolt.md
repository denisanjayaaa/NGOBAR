## 2024-05-28 - Avoid Event Loop Flooding in Scroll Handlers
**Learning:** In scroll event handlers that trigger `setTimeout` calls for animations, failing to track the state of the elements can lead to redundant timeouts being queued up when a user scrolls multiple times or quickly. This floods the event loop unnecessarily.
**Action:** When queuing async operations like `setTimeout` in high-frequency event handlers, introduce a state tracking mechanism (e.g. `addClass('pending')` / `hasClass('pending')`) to avoid duplicate executions.
