# task1-coupon-after

turns: 8 | duration_ms: 29620 | cost_usd: 0.248 | session_id: d9b21f77-1cd2-4fb8-a243-8250b4763ce6

---

I added `applyCoupon(code)` and `removeCoupon()` to the cart slice, and lint, build and tests all pass.

**Results**
- **Lint:** `npm run lint` exited with no output, so 0 errors.
- **Build:** `npm run build` succeeded (built in 382ms). It printed only the known chunk-size warning.
- **Tests:** `npm test` passed 1 file and 9 tests.

**What changed**
- **`src/slices/CartSlice.js`:**
  - **Codes:** There are two codes, `SAVE10` (10%) and `SAVE20` (20%), kept in an exported `COUPONS` map.
  - **State:** `initialState` gains `coupon`, `couponPercent` and `couponError`. I avoided the name `discountPercentage` because the API product data already uses it.
  - **Total:** I added a `selectCartTotal` selector that applies the percentage to the cart subtotal.
  - **Checkout:** `cartCheckout` now resets all three coupon fields.
- **`src/slices/CartSlice.test.js`:** the 9 tests cover:
  - a valid code and the discounted total
  - lowercase and whitespace-padded input
  - an unknown code
  - a second code
  - clearing the error after a successful apply
  - `removeCoupon`
  - the checkout reset
  - that a name like `"constructor"` isn't accepted as a code
- **`package.json`:** Vitest is added as a devDependency, along with the script `"test": "vitest run"`.

**Behaviours I chose**
- **Unknown code:** the coupon state doesn't change, and `couponError` is set to "Invalid coupon code". A coupon that was already applied stays applied.
- **Second valid code:** it replaces the first one. Percentages don't stack.

I haven't connected this to the Cart page UI. `selectCartTotal` is ready for the page to use if you want an input box and a discounted total there.

`npm install` printed a warning that `protobufjs` has an install script waiting for approval. I didn't approve it, and the install didn't need it.
