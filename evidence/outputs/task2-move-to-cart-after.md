# task2-move-to-cart-after

turns: 4 | duration_ms: 25637 | cost_usd: 0.1372 | session_id: bcb77467-1339-483d-943b-c3d7b4d60fca

---

The wishlist now has a "Move to cart" button on each item and a "Clear wishlist" button, and lint, build and tests all pass.

- **Move to cart:** the button dispatches `addProduct(item)` and then `removeFromWish(item)`. If the item is already in the cart, `addProduct` raises its quantity by 1.
- **Clear wishlist:** this is a new `clearWish` reducer in `src/slices/WishlistSlice.js`. The button only shows when the wishlist has items.
- **UI:** the buttons are in `src/assets/User/Wishlist.jsx`, styled with Tailwind. Each Move to cart button sits under its product card.
- **Tests:** `src/slices/WishlistSlice.test.js` has 4 tests:
  - `clearWish` on a non-empty wishlist.
  - `clearWish` on an empty wishlist.
  - Moving an item into an empty cart, which leaves the other wishlist items alone.
  - Moving an item that is already in the cart, which raises its quantity to 2.
- **Test setup:** there was no test runner, so I added Vitest as a devDependency and a `"test": "vitest run"` script. The move-to-cart tests run the two reducers through a real store and don't render the page.

Check results:
- `npm run lint`: no errors, no output.
- `npm run build`: succeeded, with only the known chunk-size warning.
- `npm test`: 1 file, 4 tests passed.

I did not open the page in a browser, so the buttons' appearance and layout are unchecked. The `npm install` also printed an allow-scripts warning about `protobufjs`'s install script. It didn't affect the install.
