# CLAUDE.md

## Commands
- `npm run dev` — Vite dev server (:5173)
- `npm run lint` — ESLint. Currently 0 errors; keep it that way.
- `npm run build` — must succeed. The chunk-size warning is known; ignore it.
- There is NO test runner installed and no `test` script. Do not invent one.
  If tests are required, use Vitest as a devDependency, add the script
  `"test": "vitest run"`, and put tests next to the file: `X.test.js`.
- Reducer tests are plain JS: call `reducer(state, action)`. No React,
  no DOM, no Provider needed.

## Definition of done
`npm run lint` (0 errors) AND `npm run build` AND `npm test` all pass.
Report the actual output of each. Do not claim done without running them.

## Redux gotchas (src/slices, src/store.js)
- State keys are lowercase and fixed: `state.cartslice.products`,
  `state.wishslice.wishproducts`. Don't rename them.
- Actions take the WHOLE product object, not an id.
  `removeProduct({ id })`, not `removeProduct(5)`.
- Cart items are `{...product, quantity}`; `decreaseQuantity` deletes the
  item when quantity hits 0; `cartCheckout` empties the cart.
- Reducers mutate the draft (Immer). Never return a mutated copy of state.
- dummyjson products already have `price` and `discountPercentage`.
  That is the PRODUCT discount from the API. Do not reuse that name for
  anything new (e.g. a coupon).
- Any new cart field goes in `initialState` in CartSlice.js, and
  `cartCheckout` must reset it.

## Context and hooks gotchas
- Use the custom hooks, never `useContext` directly. Both are DEFAULT
  exports: `import UseAuth from "../assets/User/AuthContext"`,
  `import UseSearch from "../assets/User/SearchContext"`.
- Contexts and the Cart/Wishlist pages live in `src/assets/User/`, not
  in `src/components/`.
- The route guard reads localStorage `"userlogged"` (string "true"), NOT
  `loggedUser` from AuthContext (which starts as false on every reload).
  Never change the guard to depend on the context value.

## Conventions that differ from defaults
- Files are PascalCase.jsx, including slices (`CartSlice.js`). Exports are default.
- Prefer Tailwind classes. Do not add CSS files, FontAwesome usage, or
  Emotion calls (MUI already pulls Emotion in).
- Navigation: `<Link>` / `useNavigate`, not `<a>`.
- Data comes from dummyjson.com only. No other external APIs.

## Do not touch
- `src/SinglePages/` — unused legacy.
- `src/firebase.js` — no config changes.
- `dist/` — build output, never hand-edit.
- Do not add dependencies other than Vitest without asking first.
- Do not remove existing features or exports.
