// import CartItems from "@/features/carts/components/cart-items";
// import CartSummary from "@/features/carts/components/cart-summary";
// import EmptyCart from "@/features/carts/components/empty-cart";
// import { getUserCart } from "@/features/carts/db/carts";
// import { headers } from "next/headers";

// const CartPage = async () => {
//   const head = await headers();
//   const userId = head.get("x-user-id");
//   const cart = await getUserCart(userId);

//   return (
//     <div className="container mx-auto px-4 py-8">
//       {/* <h1 className="text-2xl font-bold mb-6">ตะกร้าของฉัน</h1> */}

//       <h1
//         className="relative text-4xl md:text-5xl font-extrabold mb-12 text-center
//              text-transparent bg-clip-text
//              bg-gradient-to-r from-lime-400 via-emerald-500 to-green-700
//              drop-shadow-[0_6px_20px_rgba(16,185,129,0.45)] tracking-widest"
//       >
//         <span
//           className="absolute left-1/2 -bottom-4 w-32 h-1.5
//                bg-gradient-to-r from-lime-400 to-green-600
//                rounded-full transform -translate-x-1/2 shadow-md"
//         ></span>
//         🛒 ตะกร้าของฉัน
//       </h1>

//       {!cart || cart.items.length === 0 ? (
//         <EmptyCart />
//       ) : (
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">
//             <CartItems cart={cart} />
//           </div>

//           <div className="lg:col-span-1">
//             <CartSummary cart={cart} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;

import CartPageClient from "@/features/carts/components/cart-page-client";
import { getUserCart } from "@/features/carts/db/carts";
import { headers } from "next/headers";

const CartPage = async () => {
  const head = await headers();
  const userId = head.get("x-user-id");
  const cart = await getUserCart(userId);

  return <CartPageClient cart={cart} />;
};

export default CartPage;



