## 2024-05-20 - High-Frequency Event Loop Flooding and Redundant DOM Traversal

**Learning:** In the parallax codebase, setting asynchronous timeouts (`setTimeout`) directly inside high-frequency event listeners like `$(window).scroll()` without a state lock causes massive event loop flooding. Additionally, repeatedly performing jQuery DOM selections inside these handlers significantly increases unnecessary CPU work.
**Action:** When working with high-frequency events in this codebase, always cache jQuery selectors outside the event loop and implement a state-tracking mechanism (like adding a `pending` class or a boolean flag) to prevent duplicate queued operations.
