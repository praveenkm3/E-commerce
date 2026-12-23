import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./slices/CartSlice";
import WishListReducer from "./slices/WishlistSlice";
import OrdersReducer from "./slices/OrdersSlice";

const STORAGE_KEY = "shopkart-shopping-state";

function readPersistedState() {
  try {
    const storedState = localStorage.getItem(STORAGE_KEY);
    if (!storedState) return undefined;

    const parsedState = JSON.parse(storedState);
    if (
      !parsedState ||
      !Array.isArray(parsedState.cartslice?.products) ||
      !Array.isArray(parsedState.wishslice?.wishproducts) ||
      !Array.isArray(parsedState.orderslice?.orders)
    ) {
      throw new Error("Saved shopping data has an unexpected format.");
    }

    return {
      cartslice: {
        products: parsedState.cartslice.products,
        couponCode: "",
        discount: 0,
        deliveryPincode: "",
      },
      wishslice: { wishproducts: parsedState.wishslice.wishproducts },
      orderslice: { orders: parsedState.orderslice.orders },
    };
  } catch (error) {
    console.error("Unable to restore saved shopping data.", error);
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    cartslice: CartReducer,
    wishslice: WishListReducer,
    orderslice: OrdersReducer,
  },
  preloadedState: readPersistedState(),
});

store.subscribe(() => {
  const state = store.getState();
  const shoppingState = {
    cartslice: { products: state.cartslice.products },
    wishslice: { wishproducts: state.wishslice.wishproducts },
    orderslice: { orders: state.orderslice.orders },
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shoppingState));
  } catch (error) {
    console.error("Unable to save shopping data.", error);
  }
});
