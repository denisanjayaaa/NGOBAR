1. **Analyze `3. parallax/js/script.js`**: Notice that `$(window).scroll()` contains multiple redundant DOM queries and lacks state tracking for its `setTimeout` loop.
2. **Optimize `script.js`**:
   - Cache jQuery selectors (`$('.jumbotron img')`, `$('.jumbotron h1')`, `$('.jumbotron p')`, `$('.portfolio')`, `$('.portfolio .thumbnail')`) outside the scroll event handler.
   - Implement state tracking inside the `.portfolio .thumbnail` `.each()` loop to ensure `setTimeout` is only queued once per element by checking for and adding a `pending` class, before it adds `muncul`.
3. **Verify locally**: Make sure that the changes do not break existing functionality (parallax effect and portfolio fade-in) and syntactically valid using `node -c`.
4. **Complete pre-commit steps**.
5. **Create PR**: Submit the change with "⚡ Bolt: [performance improvement]" title and required description.
