# clear-taskA

turns: 5 | duration_ms: 11688 | cost_usd: 0.1059 | session_id: a16accd9-3abb-4182-b934-e12eab4267f2

---

The cart total is computed in the Cart component each time it renders. It isn't stored in Redux. I didn't modify any files.

**Files involved**
- `src/assets/User/Cart.jsx` calculates and displays the total.
- `src/slices/CartSlice.js` holds the cart data the total is built from.
- `src/store.js` registers the slice under `state.cartslice`. I didn't open it.

**Where the data comes from** (`CartSlice.js`)
- State is just `{ products: [] }`. There is no total field in the store.
- `addProduct` pushes `{...product, quantity: 1}`, or increments `quantity` if the item already exists (matched by `id`).
- `decreaseQuantity` decrements `quantity` and removes the item when it reaches 0.
- `removeProduct` filters the item out by `id`.
- `cartCheckout` empties `products`.

**How the total is calculated** (`Cart.jsx:14-26`)
- The component reads `state.cartslice.products` with `useSelector`.
- A local function `totalPrice(products)` loops over the items and sums `price × quantity`:
  - If `quantity >= 1`, it adds `(Number(ele.price) || 0) * (ele.quantity || 0)`.
  - Otherwise it adds `Number(ele.price)` as a fallback, so it counts one unit. In practice quantity is always at least 1, so this branch shouldn't run. If `price` were missing, it would add `NaN`.
- It uses the raw `ele.price`. The dummyjson `discountPercentage` is ignored, so the total is the pre-discount price.
- There are no tax, shipping or coupon lines.

**How it's displayed** (`Cart.jsx:92-98`)
- The right-hand column has an "Order Summary" heading.
- Below it is `<h1>Total Price ${totalPrice(products)}</h1>`.
- The value is not rounded or formatted. Floating-point sums such as `19.99 × 3` can show long decimals like `59.97000000000001`.
- A "Check Out" button dispatches `cartCheckout()`, which clears the cart.
- Each line item shows only the unit price (`${item.price}`, line 60) and the quantity. It doesn't show a per-line subtotal.
- When the cart is empty, the page renders `EmptyShow` instead of the summary.
