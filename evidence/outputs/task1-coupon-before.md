# task1-coupon-before

turns: 5 | duration_ms: 30729 | cost_usd: 0.2518 | session_id: 20486929-cbba-4ff1-b20b-b31854e6adb1

---

I added coupon support to the cart slice in `src/slices/CartSlice.js`. All 11 new tests pass and ESLint is clean on `src/slices`. I didn't run the full-repo lint or build.

**Behavior**
- **Codes:** `SAVE10` takes 10% off and `SAVE20` takes 20% off. They live in the exported `COUPONS` map. Codes are trimmed and case-insensitive.
- **`applyCoupon(code)`:** an unknown or empty code sets `couponError` to `"Invalid coupon code"`.
- **Bad code after a good one:** the existing coupon stays applied.
- **Second valid coupon:** it replaces the first, so coupons don't stack. I chose replace over stacking. If you want stacking or a best-of rule, that's a small change in the reducer.
- **`removeCoupon()`:** clears the coupon and any error.
- **Checkout:** `cartCheckout` now also clears the coupon.
- **Totals:** I added a `selectCartTotals(state)` selector that returns `{ subtotal, discount, total }`, with the discount rounded to cents.
- **Tests:** they are in `src/slices/CartSlice.test.js`. They cover apply, case and whitespace handling, unknown codes, inherited keys like `"constructor"`, replacing a coupon, remove, checkout, and the totals.
- **Vitest:** I added it as a devDependency with `npm test` (`vitest run`).

I did not change `Cart.jsx`, so the cart page doesn't show a coupon input or the discounted total yet. It still computes its own total. Wiring it up would mean a code input plus `selectCartTotals` in the Order Summary. I can do that next if you want.

I haven't committed anything.
