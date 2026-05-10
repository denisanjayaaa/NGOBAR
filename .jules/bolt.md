## 2024-05-10 - jQuery Parallax DOM Caching
**Learning:** High-frequency event listeners (like `scroll`) in standard jQuery applications without frameworks suffer heavily from redundant DOM traversals. Caching static elements globally or within a wider scope is crucial for animation performance.
**Action:** When inspecting legacy jQuery code, always check `scroll`, `resize`, and `mousemove` events for repeated selector lookups (`$('.class')`) and hoist them into variables.
