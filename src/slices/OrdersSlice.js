import { createSlice } from "@reduxjs/toolkit";

const ordersSlice = createSlice({
  name: "orderslice",
  initialState: {
    orders: [],
  },
  reducers: {
    addOrder: (state, action) => {
      state.orders.unshift(action.payload);
    },
  },
});

export const { addOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
