// "use client";

// import { useState } from "react";
// import CartItems from "@/features/carts/components/cart-items";
// import CartSummary from "@/features/carts/components/cart-summary";
// import EmptyCart from "@/features/carts/components/empty-cart";
// import { CartType } from "@/types/cart";

// interface CartPageClientProps {
//   cart: CartType | null;
// }

// export default function CartPageClient({ cart }: CartPageClientProps) {
//   const [selectedWeights, setSelectedWeights] = useState<
//     Record<string, { id: string; price: number }>
//   >({});

//   if (!cart || cart.items.length === 0) {
//     return <EmptyCart />;
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1
//         className="relative text-4xl md:text-5xl font-extrabold mb-12 text-center
//           text-transparent bg-clip-text
//           bg-gradient-to-r from-lime-400 via-emerald-500 to-green-700
//           drop-shadow-[0_6px_20px_rgba(16,185,129,0.45)] tracking-widest"
//       >
//         <span
//           className="absolute left-1/2 -bottom-4 w-32 h-1.5
//             bg-gradient-to-r from-lime-400 to-green-600
//             rounded-full transform -translate-x-1/2 shadow-md"
//         />
//         🛒 ตะกร้าของฉัน
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         <div className="lg:col-span-2">
//           <CartItems
//             cart={cart}
//             selectedWeights={selectedWeights}
//             setSelectedWeights={setSelectedWeights}
//           />
//         </div>

//         <div className="lg:col-span-1">
//           <CartSummary cart={cart} selectedWeights={selectedWeights} />
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import CartItems from "@/features/carts/components/cart-items";
import CartSummary from "@/features/carts/components/cart-summary";
import EmptyCart from "@/features/carts/components/empty-cart";
import { CartType } from "@/types/cart";

interface CartPageClientProps {
  cart: CartType | null;
}

export default function CartPageClient({ cart }: CartPageClientProps) {
  // ✅ ใช้เป็น state หลักแทน cart จาก props
  const [opCart, setOpCart] = useState<CartType | null>(cart);

  const [selectedWeights, setSelectedWeights] = useState<
    Record<string, { id: string; price: number }>
  >({});

  if (!opCart || opCart.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1
        className="relative text-4xl md:text-5xl font-extrabold mb-12 text-center
          text-transparent bg-clip-text
          bg-gradient-to-r from-lime-400 via-emerald-500 to-green-700
          drop-shadow-[0_6px_20px_rgba(16,185,129,0.45)] tracking-widest"
      >
        <span
          className="absolute left-1/2 -bottom-4 w-32 h-1.5
            bg-gradient-to-r from-lime-400 to-green-600
            rounded-full transform -translate-x-1/2 shadow-md"
        />
        🛒 ตะกร้าของฉัน
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CartItems
            cart={opCart} // ✅ ส่ง opCart ไปแทน cart
            setOpCart={setOpCart} // ✅ ส่ง setOpCart ให้ CartItems
            selectedWeights={selectedWeights}
            setSelectedWeights={setSelectedWeights}
          />
        </div>

        <div className="lg:col-span-1">
          <CartSummary
            cart={opCart}
            setOpCart={setOpCart} // ✅ ต้องส่งไปด้วย
            selectedWeights={selectedWeights}
          />
        </div>
      </div>
    </div>
  );
}


