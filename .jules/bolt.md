## 2024-05-11 - Optimize Uncached jQuery DOM Queries In Scroll Events
**Learning:** Found a common anti-pattern where expensive jQuery DOM queries were being executed repeatedly inside a high-frequency `scroll` event handler, causing redundant main-thread blocking and layout thrashing in older frameworks.
**Action:** Always cache jQuery selectors (`var $element = $(".element")`) outside of the scroll or resize event listeners. Even better, consider throttling or debouncing if calculation is still heavy.
