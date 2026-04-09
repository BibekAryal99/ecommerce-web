"use client";

import CartContent from "@/components/CartContent";
import { Suspense } from "react";

const CartPage = () => {
  return (
    <Suspense fallback={<div>Loading cart...</div>}>
      <CartContent />
    </Suspense>
  );
};

export default CartPage;
