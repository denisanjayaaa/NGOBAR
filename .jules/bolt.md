## 2024-05-24 - jQuery Selector Caching and Event Loop Protection in Scroll Handlers
**Learning:** Repetitive DOM queries (like `$('.jumbotron img')`) and unguarded asynchronous queues (like `setTimeout`) inside high-frequency event handlers like `scroll` can cause significant layout thrashing and event loop flooding.
**Action:** Always cache static jQuery selectors outside of event loops, and use a state tracking mechanism (like a boolean flag) to ensure asynchronous operations triggered by scroll states are only fired once.
