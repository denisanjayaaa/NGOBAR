## 2024-06-24 - Avoid redundant asynchronous setups in high-frequency events
**Learning:** Found that queuing `setTimeout` inside a `scroll` event handler without a flag floods the event loop with redundant animations every time the user scrolls. Also, querying the DOM with jQuery repeatedly inside the `scroll` event is inefficient.
**Action:** Always cache jQuery selectors outside high-frequency event listeners (like `scroll`) and use a state-tracking flag (`isAnimated`, `hasRun`, etc.) to execute staggered animations or async setups exactly once when a threshold is met.
