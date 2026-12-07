# task2-move-to-cart-before

turns: 6 | duration_ms: 35398 | cost_usd: 0.1599 | session_id: 3bf04c7b-a7a7-49fb-aa97-e3639d61c014

---

The wishlist now has a "Move to cart" button on each item and a "Clear wishlist" button on the page. The 5 new tests pass, `npm run lint` is clean, and `npm run build` succeeds. The build prints only a chunk-size warning. I haven't opened the page in a browser, so the layout is untested.

- **Move to cart:** `moveToCart(item)` in `src/slices/WishlistSlice.js` adds the item to the cart and removes it from the wishlist. If the item is already in the cart, its quantity goes up by 1, because it uses the existing `addProduct`.
- **Clear wishlist:** a new `clearWish` reducer empties the wishlist and leaves the cart alone.
- **Page changes (`src/assets/User/Wishlist.jsx`):**
  - Each card has a button under it.
  - The "Clear wishlist" button appears only when the wishlist isn't empty.
  - I changed the list key from the array index to `item.id`, because items now get removed from the middle of the list.
- **Tests:** the project had no test runner, so I added `vitest`, `jsdom` and `@testing-library/react`, plus `jest-dom`, which the tests don't use. I also added an `npm test` script and a `test` block in `vite.config.js`. The slice tests are in `src/slices/WishlistSlice.test.js` and the page tests in `src/assets/User/Wishlist.test.jsx`. The page tests mock `Navbar`, `MediaCard` and `EmptyShow`, so they check only the wishlist page's own behaviour.

`npm install` printed warnings about install scripts needing approval, which I left alone. Nothing is committed.
