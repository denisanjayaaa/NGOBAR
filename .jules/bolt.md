## 2024-05-24 - Cached Selectors and State Tracking in Scroll Handlers
**Learning:** High-frequency event handlers like 'scroll' can cause severe performance issues when querying the DOM directly on every tick, and queuing asynchronous operations (like `setTimeout`) inside them without state tracking can flood the event loop.
**Action:** Always cache jQuery objects outside of event handlers and use a 'pending' state class to prevent redundant timeout creation in scroll listeners.
