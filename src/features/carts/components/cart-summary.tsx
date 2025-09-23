// "use client";

// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import { formatPrice } from "@/lib/formatPrice";
// import { CartType } from "@/types/cart";
// import { ShoppingBag } from "lucide-react";
// import Link from "next/link";
// import { clearCartAction } from "../actions/carts";
// import { toast } from "sonner";
// import { useOptimistic, useTransition } from "react";

// interface CartSummaryProps {
//   cart: CartType;
// }

// const CartSummary = ({ cart }: CartSummaryProps) => {
//   // eslint-disable-next-line
//   const [isPending, startTransition] = useTransition();
//   const [opCart, updateOpCart] = useOptimistic(
//     cart,
//     (state, action: "clear") => {
//       if (action === "clear") {
//         return {
//           ...state,
//           items: [],
//           cartTotal: 0,
//           itemCount: 0,
//         };
//       }

//       return state;
//     },
//   );

//   const handleClearCart = async () => {
//     startTransition(() => {
//       updateOpCart("clear");
//     });

//     const result = await clearCartAction();

//     if (result.success) {
//       toast.success(result.message);
//     } else {
//       toast.error(result.message);
//     }
//   };

//   return (
//     <Card className="p-4">
//       <h2 className="text-xl font-semibold mb-4">สรุปการสั่งซื้อ</h2>

//       <div className="flex justify-between">
//         <span>ยอดรวมย่อย</span>
//         <span>{formatPrice(opCart.cartTotal)}</span>
//       </div>

//       <div className="flex justify-between text-muted-foreground">
//         <span>ค่าจัดส่ง</span>
//         <span>ฟรี</span>
//       </div>

//       <Separator />

//       <div className="flex justify-between font-semibold text-lg">
//         <span>ทั้งหมด</span>
//         <span>{formatPrice(opCart.cartTotal)}</span>
//       </div>

//       <div className="pt-4 space-y-2">
//         <Button size="lg" className="w-full" asChild>
//           <Link href="/checkout">
//             <ShoppingBag size={18} />
//             <span>เช็คเอาท์</span>
//           </Link>
//         </Button>
//         <Button
//           variant="outline"
//           className="w-full"
//           disabled={opCart.items.length === 0}
//           onClick={handleClearCart}
//         >
//           ล้างตะกร้า
//         </Button>
//       </div>
//     </Card>
//   );
// };

// export default CartSummary;

// "use client";

// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import { formatPrice } from "@/lib/formatPrice";
// import { CartType } from "@/types/cart";
// import { ShoppingBag } from "lucide-react";
// import Link from "next/link";
// import { clearCartAction } from "../actions/carts";
// import { toast } from "sonner";
// import { useOptimistic, useTransition } from "react";

// interface CartSummaryProps {
//   cart: CartType;
// }

// const CartSummary = ({ cart }: CartSummaryProps) => {
//   // ✅ useTransition สำหรับ isPending
//   const [isPending, startTransition] = useTransition();

//   // ✅ useOptimistic สำหรับ optimistic update
//   const [opCart, updateOpCart] = useOptimistic(
//     cart,
//     (state, action: "clear") => {
//       if (action === "clear") {
//         return {
//           ...state,
//           items: [],
//           cartTotal: 0,
//           itemCount: 0,
//         };
//       }
//       return state;
//     }
//   );

//   // ✅ ฟังก์ชันล้างตะกร้า
//   const handleClearCart = async () => {
//     startTransition(() => {
//       updateOpCart("clear");
//     });

//     try {
//       const result = await clearCartAction();
//       if (result.success) {
//         toast.success(result.message);
//       } else {
//         toast.error(result.message);
//       }
//     } catch {
//       toast.error("เกิดข้อผิดพลาด กรุณาลองอีกครั้ง");
//     }
//   };

//   return (
//     <Card className="p-4">
//       <h2 className="text-xl font-semibold mb-4">สรุปการสั่งซื้อ</h2>

//       <div className="flex justify-between">
//         <span>ยอดรวมย่อย</span>
//         <span>{formatPrice(opCart.cartTotal)}</span>
//       </div>

//       <div className="flex justify-between text-muted-foreground">
//         <span>ค่าจัดส่ง</span>
//         <span>ฟรี</span>
//       </div>

//       <Separator />

//       <div className="flex justify-between font-semibold text-lg">
//         <span>ทั้งหมด</span>
//         <span>{formatPrice(opCart.cartTotal)}</span>
//       </div>

//       <div className="pt-4 space-y-2">
//         <Button size="lg" className="w-full" asChild disabled={isPending}>
//           <Link href="/checkout">
//             <ShoppingBag size={18} />
//             <span>เช็คเอาท์</span>
//           </Link>
//         </Button>
//         <Button
//           variant="outline"
//           className="w-full"
//           disabled={opCart.items.length === 0 || isPending}
//           onClick={handleClearCart}
//         >
//           ล้างตะกร้า
//         </Button>
//       </div>
//     </Card>
//   );
// };

// export default CartSummary;

// "use client";

// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import { formatPrice } from "@/lib/formatPrice";
// import { CartType } from "@/types/cart";
// import { ShoppingBag } from "lucide-react";
// import Link from "next/link";
// import { clearCartAction } from "../actions/carts";
// import { toast } from "sonner";
// import { useTransition } from "react";

// interface CartSummaryProps {
//   cart: CartType;
//   selectedWeights: Record<string, { id: string; price: number }>;
// }

// const CartSummary = ({ cart, selectedWeights }: CartSummaryProps) => {
//   const [isPending, startTransition] = useTransition();

//   // ✅ คำนวณรวมใหม่จาก selectedWeights
//   const newCartTotal = cart.items.reduce((sum, item) => {
//     const unitPrice = selectedWeights[item.id]?.price ?? item.price;
//     return sum + unitPrice * item.count;
//   }, 0);

//   // ✅ ฟังก์ชันล้างตะกร้า
//   const handleClearCart = async () => {
//     startTransition(async () => {
//       try {
//         const result = await clearCartAction();
//         if (result.success) {
//           toast.success(result.message);
//         } else {
//           toast.error(result.message);
//         }
//       } catch {
//         toast.error("เกิดข้อผิดพลาด กรุณาลองอีกครั้ง");
//       }
//     });
//   };

//   return (
//     <Card className="p-4">
//       <h2 className="text-xl font-semibold mb-4">สรุปการสั่งซื้อ</h2>

//       <div className="flex justify-between">
//         <span>ยอดรวมย่อย</span>
//         <span>{formatPrice(newCartTotal)}</span>
//       </div>

//       <div className="flex justify-between text-muted-foreground">
//         <span>ค่าจัดส่ง</span>
//         <span>ฟรี</span>
//       </div>

//       <Separator />

//       <div className="flex justify-between font-semibold text-lg">
//         <span>ทั้งหมด</span>
//         <span>{formatPrice(newCartTotal)}</span>
//       </div>

//       <div className="pt-4 space-y-2">
//         <Button size="lg" className="w-full" asChild disabled={isPending}>
//           <Link href="/checkout">
//             <ShoppingBag size={18} />
//             <span>เช็คเอาท์</span>
//           </Link>
//         </Button>
//         <Button
//           variant="outline"
//           className="w-full"
//           disabled={cart.items.length === 0 || isPending}
//           onClick={handleClearCart}
//         >
//           ล้างตะกร้า
//         </Button>
//       </div>
//     </Card>
//   );
// };

// export default CartSummary;


"use client";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/formatPrice";
import { CartType } from "@/types/cart";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { clearCartAction } from "../actions/carts";
import { toast } from "sonner";

interface CartSummaryProps {
  cart: CartType;
  selectedWeights: Record<string, { id: string; price: number }>;
  setOpCart: React.Dispatch<React.SetStateAction<CartType | null>>;
}

const CartSummary = ({
  cart,
  selectedWeights,
  setOpCart,
}: CartSummaryProps) => {
  const newCartTotal = cart.items.reduce((sum, item) => {
    const unitPrice = selectedWeights[item.id]?.price ?? item.product.price; // ถ้ายังไม่เลือก ใช้ราคาปกติ
    return sum + unitPrice * item.count;
  }, 0);

  // ✅ ฟังก์ชันล้างตะกร้า
  const handleClearCart = async () => {
    const result = await clearCartAction();
    if (result.success) {
      toast.success(result.message);
      // ล้าง state ของ cart เพื่อให้หน้ารีเฟรชทันที
      setOpCart({ ...cart, items: [], cartTotal: 0, itemCount: 0 });
    } else {
      toast.error(result.message);
    }
  };

  return (
    <Card className="p-4">
      <h2 className="text-xl font-semibold mb-4">สรุปการสั่งซื้อ</h2>

      {/* ยอดรวมย่อย */}
      <div className="flex justify-between mb-1">
        <span>ยอดรวมย่อย</span>
        <span className="font-medium">{formatPrice(newCartTotal)}</span>
      </div>

      {/* ค่าจัดส่ง */}
      <div className="flex justify-between text-muted-foreground mb-2">
        <span>ค่าจัดส่ง</span>
        <span>ฟรี</span>
      </div>

      <Separator />

      {/* ยอดรวมทั้งหมด */}
      <div className="flex justify-between font-semibold text-lg mt-2">
        <span>ทั้งหมด</span>
        <span>{formatPrice(newCartTotal)}</span>
      </div>

      {/* ปุ่มเช็คเอาท์ และ ล้างตะกร้า */}
      <div className="pt-4 space-y-2">
        <Button size="lg" className="w-full" asChild>
          <Link href="/checkout">
            <ShoppingBag size={18} className="mr-2" />
            เช็คเอาท์
          </Link>
        </Button>

        <Button
          variant="outline"
          className="w-full"
          disabled={cart.items.length === 0}
          onClick={handleClearCart}
        >
          ล้างตะกร้า
        </Button>
      </div>
    </Card>
  );
};

export default CartSummary;




