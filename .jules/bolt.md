## 2024-06-04 - Scroll Event Loop Flooding with Un-throttled Animations
**Learning:** Using `setTimeout` loops within a high-frequency event like window scrolling without state tracking causes multiple redundant timeouts to be queued on every scroll tick. This rapidly floods the event loop, causing severe lag and potential memory leaks during scrolling animations.
**Action:** Always implement a state tracking mechanism (e.g., adding a 'pending' class to the container) when initiating timeout-based animations within high-frequency event handlers, and cache DOM elements outside the handler.
