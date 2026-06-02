## 2024-06-03 - [Preventing SetTimeout Floods in Scroll Handlers]
**Learning:** Found a specific anti-pattern in the parallax codebase where a `setTimeout` loop runs inside a high-frequency `scroll` event handler without checking if the timeout was already queued. This causes an event loop flood and redundant executions as the user scrolls, leading to performance issues and UI jank.
**Action:** When working with jQuery and scroll events that trigger timeouts/animations, always implement a state-tracking mechanism (like a `pending` or `active` CSS class) to prevent queueing redundant delayed actions for the same DOM element.

## 2024-06-03 - [Caching jQuery Selectors Outside Scroll Events]
**Learning:** The application was performing redundant DOM traversals (e.g., `$('.jumbotron img')`, `$('.portfolio .thumbnail')`) on every single scroll event tick.
**Action:** Always cache jQuery selector results in variables outside of high-frequency event handlers (`scroll`, `resize`, `mousemove`) to minimize redundant DOM lookups and improve framerates.