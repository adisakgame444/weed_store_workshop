// "use client";

// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { formatPrice } from "@/lib/formatPrice";
// import { CartType } from "@/types/cart";
// import { Minus, Plus, Trash2 } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useOptimistic, useState, useTransition } from "react";
// import { removeFromCartAction, updateCartItemAction } from "../actions/carts";
// import { toast } from "sonner";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// interface CartItemsProps {
//   cart: CartType;
// }

// interface CartOptimistic {
//   type: "update" | "remove";
//   itemId: string;
//   newCount?: number;
//   newPrice?: number; // ✅ เพิ่มตรงนี้
// }

// const CartItems = ({ cart }: CartItemsProps) => {
//   // eslint-disable-next-line
//   const [isPending, startTransition] = useTransition();

//   // const [opCart, updateOpCart] = useOptimistic(
//   //   cart,
//   //   (state, { type, itemId, newCount }: CartOptimistic) => {
//   //     if (type === "update" && newCount !== undefined) {
//   //       const updatedItems = state.items.map((item) => {
//   //         if (item.id === itemId) {
//   //           const newPrice = newCount * item.product.price;
//   //           return {
//   //             ...item,
//   //             count: newCount,
//   //             price: newPrice,
//   //           };
//   //         }

//   //         return item;
//   //       });

//   //       const newTotal = updatedItems.reduce(
//   //         (sum, item) => sum + item.price,
//   //         0
//   //       );

//   //       const newItemCount = updatedItems.reduce(
//   //         (sum, item) => sum + item.count,
//   //         0
//   //       );

//   //       return {
//   //         ...state,
//   //         items: updatedItems,
//   //         cartTotal: newTotal,
//   //         itemCount: newItemCount,
//   //       };
//   //     }

//   //     if (type === "remove") {
//   //       const updatedItems = state.items.filter((item) => itemId !== item.id);

//   //       const newTotal = updatedItems.reduce(
//   //         (sum, item) => sum + item.price,
//   //         0
//   //       );

//   //       const newItemCount = updatedItems.reduce(
//   //         (sum, item) => sum + item.count,
//   //         0
//   //       );

//   //       return {
//   //         ...state,
//   //         items: updatedItems,
//   //         cartTotal: newTotal,
//   //         itemCount: newItemCount,
//   //       };
//   //     }

//   //     return state;
//   //   }
//   // );

//   // const handleUpdateQty = async (itemId: string, newCount: number) => {
//   //   startTransition(() => {
//   //     updateOpCart({ type: "update", itemId, newCount });
//   //   });

//   //   const formData = new FormData();
//   //   formData.append("cart-item-id", itemId);
//   //   formData.append("new-count", newCount.toString());

//   //   const result = await updateCartItemAction(formData);

//   //   if (result && result.message) {
//   //     toast.error(result.message);
//   //   }
//   // };

//   const [opCart, updateOpCart] = useOptimistic(
//     cart,
//     (state, { type, itemId, newCount, newPrice }: CartOptimistic) => {
//       if (type === "update" && newCount !== undefined) {
//         const updatedItems = state.items.map((item) => {
//           if (item.id === itemId) {
//             // ถ้ามี newPrice (ราคาตามน้ำหนัก) ให้ใช้ newPrice แทน
//             const unitPrice = newPrice ?? item.product.price;
//             const newCalculatedPrice = unitPrice * newCount;

//             return {
//               ...item,
//               count: newCount,
//               price: newCalculatedPrice, // ✅ รวมราคารวม
//               product: {
//                 ...item.product,
//                 price: unitPrice, // ✅ ราคาต่อหน่วยก็เปลี่ยนด้วย
//               },
//             };
//           }
//           return item;
//         });

//         const newTotal = updatedItems.reduce(
//           (sum, item) => sum + item.price,
//           0
//         );
//         const newItemCount = updatedItems.reduce(
//           (sum, item) => sum + item.count,
//           0
//         );

//         return {
//           ...state,
//           items: updatedItems,
//           cartTotal: newTotal,
//           itemCount: newItemCount,
//         };
//       }

//       if (type === "remove") {
//         const updatedItems = state.items.filter((item) => itemId !== item.id);

//         const newTotal = updatedItems.reduce(
//           (sum, item) => sum + item.price,
//           0
//         );
//         const newItemCount = updatedItems.reduce(
//           (sum, item) => sum + item.count,
//           0
//         );

//         return {
//           ...state,
//           items: updatedItems,
//           cartTotal: newTotal,
//           itemCount: newItemCount,
//         };
//       }

//       return state;
//     }
//   );

//   const handleUpdateQty = async (
//     itemId: string,
//     newCount: number,
//     newPrice?: number
//   ) => {
//     startTransition(() => {
//       updateOpCart({ type: "update", itemId, newCount, newPrice });
//     });

//     const formData = new FormData();
//     formData.append("cart-item-id", itemId);
//     formData.append("new-count", newCount.toString());
//     if (newPrice !== undefined) {
//       formData.append("new-price", newPrice.toString());
//     }

//     const result = await updateCartItemAction(formData);

//     if (result && result.message) {
//       toast.error(result.message);
//     }
//   };

//   const handleRemoveItem = async (itemId: string) => {
//     startTransition(() => {
//       updateOpCart({ type: "remove", itemId });
//     });

//     const result = await removeFromCartAction(itemId);
//     if (result && result.message) {
//       toast.error(result.message);
//     }
//   };

//   const [selectedWeights, setSelectedWeights] = useState<
//     Record<string, { id: string; price: number }>
//   >(() =>
//     opCart.items.reduce((acc, item) => {
//       const firstWeight = item.product.weights?.[0];
//       acc[item.id] = firstWeight
//         ? { id: firstWeight.id, price: firstWeight.price }
//         : { id: "", price: item.product.price };
//       return acc;
//     }, {} as Record<string, { id: string; price: number }>)
//   );

//   return (
//     <Card className="p-4">
//       <h2 className="text-xl font-semibold mb-4">รายการในตะกร้า</h2>

//       {opCart.items.map((item, index) => (
//         <div key={index} className="flex flex-col sm:flex-row gap-4 pb-4">
//           <div className="relative size-24 border border-primary rounded-md overflow-hidden">
//             <Link href={`/products/${item.product.id}`}>
//               <Image
//                 alt={item.product.title}
//                 src={
//                   item.product.mainImage?.url || "/images/no-product-image.webp"
//                 }
//                 fill
//                 className="object-cover"
//               />
//             </Link>
//           </div>

//           <Select
//             value={selectedWeights[item.id]?.id}
//             onValueChange={(value) => {
//               const weightObj = item.product.weights?.find(
//                 (w) => w.id === value
//               );
//               if (weightObj) {
//                 setSelectedWeights((prev) => ({
//                   ...prev,
//                   [item.id]: { id: weightObj.id, price: weightObj.price },
//                 }));

//                 // อัปเดตราคาใน optimistic cart
//                 handleUpdateQty(item.id, item.count, weightObj.price);
//               }
//             }}
//           >
//             <SelectTrigger className="w-full">
//               <SelectValue placeholder="เลือกน้ำหนัก / ราคาต่อน้ำหนัก" />
//             </SelectTrigger>
//             <SelectContent>
//               {item.product.weights?.map((w) => (
//                 <SelectItem key={w.id} value={w.id}>
//                   {w.weight} g - {formatPrice(w.price)}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>

//           {/* Product Detail */}
//           <div className="flex-1 space-y-1">
//             <div className="flex justify-between">
//               <Link
//                 href={`/products/${item.product.id}`}
//                 className="text-lg font-medium hover:text-primary transition-colors"
//               >
//                 {item.product.title}
//               </Link>
//               {/* <p className="font-semibold">{formatPrice(item.price)}</p> */}
//               <p className="font-semibold">
//                 {selectedWeights[item.id]
//                   ? formatPrice(selectedWeights[item.id].price * item.count) // คูณจำนวนด้วย
//                   : formatPrice(item.price)}
//               </p>
//             </div>

//             <div className="text-sm text-muted-foreground">
//               ประเภท: {item.product.category.name}
//             </div>
//             {/* <div className="text-sm text-muted-foreground">
//               ราคาต่อหน่วย: {formatPrice(item.product.price)}
//             </div> */}

//             <div className="text-sm text-muted-foreground">
//               ราคาต่อหน่วย:{" "}
//               {selectedWeights[item.id]
//                 ? formatPrice(selectedWeights[item.id].price)
//                 : formatPrice(item.product.price)}
//             </div>

//             {/* <div className="flex items-center justify-between mt-2">
//               <div className="flex items-center">
//                 <Button
//                   variant="outline"
//                   className="size-8"
//                   disabled={item.count <= 1}
//                   onClick={() => handleUpdateQty(item.id, item.count - 1)}
//                 >
//                   <Minus size={14} />
//                 </Button>

//                 <span className="w-10 text-center">{item.count}</span>

//                 <Button
//                   variant="outline"
//                   className="size-8"
//                   disabled={item.count >= item.product.stock}
//                   onClick={() => handleUpdateQty(item.id, item.count + 1)}
//                 >
//                   <Plus size={14} />
//                 </Button>
//               </div>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="text-destructive/90 hover:text-destructive"
//                 onClick={() => handleRemoveItem(item.id)}
//               >
//                 <Trash2 size={18} />
//               </Button>
//             </div> */}

//             <div className="flex items-center justify-between mt-2">
//               <div className="flex items-center">
//                 <Button
//                   variant="outline"
//                   className="size-8"
//                   disabled={item.count <= 1}
//                   onClick={() =>
//                     handleUpdateQty(
//                       item.id,
//                       item.count - 1,
//                       selectedWeights[item.id]?.price ?? item.product.price
//                     )
//                   }
//                 >
//                   <Minus size={14} />
//                 </Button>

//                 <span className="w-10 text-center">{item.count}</span>

//                 <Button
//                   variant="outline"
//                   className="size-8"
//                   disabled={item.count >= item.product.stock}
//                   onClick={() =>
//                     handleUpdateQty(
//                       item.id,
//                       item.count + 1,
//                       selectedWeights[item.id]?.price ?? item.product.price
//                     )
//                   }
//                 >
//                   <Plus size={14} />
//                 </Button>
//               </div>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="text-destructive/90 hover:text-destructive"
//                 onClick={() => handleRemoveItem(item.id)}
//               >
//                 <Trash2 size={18} />
//               </Button>
//             </div>
//           </div>
//         </div>
//       ))}
//     </Card>
//   );
// };

// export default CartItems;

// "use client";

// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { formatPrice } from "@/lib/formatPrice";
// import { CartType } from "@/types/cart";
// import { Minus, Plus, Trash2 } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useState, useTransition } from "react";
// import { removeFromCartAction, updateCartItemAction } from "../actions/carts";
// import { toast } from "sonner";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// // interface CartItemsProps {
// //   cart: CartType;
// // }

// interface CartItemsProps {
//   cart: CartType;
//   selectedWeights: Record<
//     string,
//     {
//       id: string;
//       price: number;
//     }
//   >;
//   setSelectedWeights: React.Dispatch<
//     React.SetStateAction<
//       Record<
//         string,
//         {
//           id: string;
//           price: number;
//         }
//       >
//     >
//   >;
// }

// const CartItems = ({
//   cart,
//   selectedWeights,
//   setSelectedWeights,
// }: CartItemsProps) => {
//   const [isPending, startTransition] = useTransition();

//   // ✅ ใช้ useState เก็บ cart ใน component เอง
//   const [opCart, setOpCart] = useState(cart);

//   // ✅ น้ำหนักที่เลือก
//   // const [selectedWeights, setSelectedWeights] = useState<
//   //   Record<string, { id: string; price: number }>
//   // >(() =>
//   //   cart.items.reduce((acc, item) => {
//   //     const firstWeight = item.product.weights?.[0];
//   //     acc[item.id] = firstWeight
//   //       ? { id: firstWeight.id, price: firstWeight.price }
//   //       : { id: "", price: item.product.price };
//   //     return acc;
//   //   }, {} as Record<string, { id: string; price: number }>)
//   // );

//   // ✅ อัปเดตจำนวน / ราคา
//   const handleUpdateQty = async (
//     itemId: string,
//     newCount: number,
//     newPrice?: number
//   ) => {
//     // ✅ Optimistic update ด้วย startTransition
//     startTransition(() => {
//       setOpCart((prev) => {
//         const updatedItems = prev.items.map((item) =>
//           item.id === itemId
//             ? {
//                 ...item,
//                 count: newCount,
//                 price: (newPrice ?? item.product.price) * newCount,
//                 product: {
//                   ...item.product,
//                   price: newPrice ?? item.product.price,
//                 },
//               }
//             : item
//         );
//         return {
//           ...prev,
//           items: updatedItems,
//           cartTotal: updatedItems.reduce((sum, i) => sum + i.price, 0),
//           itemCount: updatedItems.reduce((sum, i) => sum + i.count, 0),
//         };
//       });
//     });

//     // ✅ อัปเดต server
//     const formData = new FormData();
//     formData.append("cart-item-id", itemId);
//     formData.append("new-count", newCount.toString());
//     if (newPrice !== undefined)
//       formData.append("new-price", newPrice.toString());

//     const result = await updateCartItemAction(formData);
//     if (result?.message) toast.error(result.message);
//   };

//   // ✅ ลบสินค้า
//   const handleRemoveItem = async (itemId: string) => {
//     startTransition(() => {
//       setOpCart((prev) => ({
//         ...prev,
//         items: prev.items.filter((item) => item.id !== itemId),
//         cartTotal: prev.items
//           .filter((item) => item.id !== itemId)
//           .reduce((sum, i) => sum + i.price, 0),
//         itemCount: prev.items
//           .filter((item) => item.id !== itemId)
//           .reduce((sum, i) => sum + i.count, 0),
//       }));
//     });

//     const result = await removeFromCartAction(itemId);
//     if (result?.message) toast.error(result.message);
//   };

//   return (
//     <Card className="p-4">
//       <h2 className="text-xl font-semibold mb-4">รายการในตะกร้า</h2>

//       {opCart.items.map((item) => (
//         <div key={item.id} className="flex flex-col sm:flex-row gap-4 pb-4">
//           {/* รูปสินค้า */}
//           <div className="relative size-24 border border-primary rounded-md overflow-hidden">
//             <Link href={`/products/${item.product.id}`}>
//               <Image
//                 alt={item.product.title}
//                 src={
//                   item.product.mainImage?.url || "/images/no-product-image.webp"
//                 }
//                 fill
//                 className="object-cover"
//               />
//             </Link>
//           </div>

//           {/* Select น้ำหนัก */}
//           <Select
//             value={selectedWeights[item.id]?.id}
//             onValueChange={(value) => {
//               const weightObj = item.product.weights?.find(
//                 (w) => w.id === value
//               );
//               if (weightObj) {
//                 setSelectedWeights((prev) => ({
//                   ...prev,
//                   [item.id]: { id: weightObj.id, price: weightObj.price },
//                 }));

//                 handleUpdateQty(item.id, item.count, weightObj.price);
//               }
//             }}
//           >
//             <SelectTrigger className="w-full">
//               <SelectValue placeholder="เลือกน้ำหนัก / ราคาต่อน้ำหนัก" />
//             </SelectTrigger>
//             <SelectContent>
//               {item.product.weights?.map((w) => (
//                 <SelectItem key={w.id} value={w.id}>
//                   {w.weight} g - {formatPrice(w.price)}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>

//           {/* Product Detail */}
//           <div className="flex-1 space-y-1">
//             <div className="flex justify-between">
//               <Link
//                 href={`/products/${item.product.id}`}
//                 className="text-lg font-medium hover:text-primary transition-colors"
//               >
//                 {item.product.title}
//               </Link>
//               {/* แสดงราคารวม */}
//               <p className="font-semibold">
//                 {selectedWeights[item.id]
//                   ? formatPrice(selectedWeights[item.id].price * item.count)
//                   : formatPrice(item.price)}
//               </p>
//             </div>

//             <div className="text-sm text-muted-foreground">
//               ประเภท: {item.product.category.name}
//             </div>

//             {/* แสดงราคาต่อหน่วย */}
//             <div className="text-sm text-muted-foreground">
//               ราคาต่อหน่วย:{" "}
//               {selectedWeights[item.id]
//                 ? formatPrice(selectedWeights[item.id].price)
//                 : formatPrice(item.product.price)}
//             </div>

//             {/* ปุ่ม + / - / ลบสินค้า */}
//             <div className="flex items-center justify-between mt-2">
//               <div className="flex items-center">
//                 <Button
//                   variant="outline"
//                   className="size-8"
//                   disabled={item.count <= 1 || isPending}
//                   onClick={() =>
//                     handleUpdateQty(
//                       item.id,
//                       item.count - 1,
//                       selectedWeights[item.id]?.price ?? item.product.price
//                     )
//                   }
//                 >
//                   <Minus size={14} />
//                 </Button>

//                 <span className="w-10 text-center">{item.count}</span>

//                 <Button
//                   variant="outline"
//                   className="size-8"
//                   disabled={item.count >= item.product.stock || isPending}
//                   onClick={() =>
//                     handleUpdateQty(
//                       item.id,
//                       item.count + 1,
//                       selectedWeights[item.id]?.price ?? item.product.price
//                     )
//                   }
//                 >
//                   <Plus size={14} />
//                 </Button>
//               </div>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="text-destructive/90 hover:text-destructive"
//                 disabled={isPending}
//                 onClick={() => handleRemoveItem(item.id)}
//               >
//                 <Trash2 size={18} />
//               </Button>
//             </div>
//           </div>
//         </div>
//       ))}
//     </Card>
//   );
// };

// export default CartItems;



"use client";

import { CartType } from "@/types/cart";
import { useTransition } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { formatPrice } from "@/lib/formatPrice";
import { updateCartItemAction, removeFromCartAction } from "../actions/carts";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";

interface CartItemsProps {
  cart: CartType;
  setOpCart: React.Dispatch<React.SetStateAction<CartType | null>>;
  selectedWeights: Record<string, { id: string; price: number }>;
  setSelectedWeights: React.Dispatch<
    React.SetStateAction<Record<string, { id: string; price: number }>>
  >;
}

const CartItems = ({
  cart,
  setOpCart,
  selectedWeights,
  setSelectedWeights,
}: CartItemsProps) => {
  const [isPending, startTransition] = useTransition();

  const handleUpdateQty = async (
    itemId: string,
    newCount: number,
    newPrice?: number
  ) => {
    startTransition(() => {
      setOpCart((prev) => {
        if (!prev) return prev;
        const updatedItems = prev.items.map((item) =>
          item.id === itemId
            ? {
                ...item,
                count: newCount,
                price: (newPrice ?? item.product.price) * newCount,
                product: {
                  ...item.product,
                  price: newPrice ?? item.product.price,
                },
              }
            : item
        );
        return {
          ...prev,
          items: updatedItems,
          cartTotal: updatedItems.reduce((sum, i) => sum + i.price, 0),
          itemCount: updatedItems.reduce((sum, i) => sum + i.count, 0),
        };
      });
    });

    const formData = new FormData();
    formData.append("cart-item-id", itemId);
    formData.append("new-count", newCount.toString());
    if (newPrice !== undefined)
      formData.append("price-per-weight", newPrice.toString());

    const result = await updateCartItemAction(formData);
    if (result?.message) toast.error(result.message);
  };

  const handleRemoveItem = async (itemId: string) => {
    startTransition(() => {
      setOpCart((prev) => {
        if (!prev) return prev;
        const filteredItems = prev.items.filter((i) => i.id !== itemId);
        return {
          ...prev,
          items: filteredItems,
          cartTotal: filteredItems.reduce((sum, i) => sum + i.price, 0),
          itemCount: filteredItems.reduce((sum, i) => sum + i.count, 0),
        };
      });
    });

    const result = await removeFromCartAction(itemId);
    if (result?.message) toast.error(result.message);
  };

  return (
    <Card>
      <CardContent>
        <div>
          {cart.items.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-4 pb-4">
              <div className="relative w-24 h-24 border border-primary rounded-md overflow-hidden">
                <Link href={`/products/${item.product.id}`}>
                  <Image
                    alt={item.product.title}
                    src={
                      item.product.mainImage?.url ||
                      "/images/no-product-image.webp"
                    }
                    fill
                    className="object-cover"
                  />
                </Link>
              </div>

              <Select
                value={selectedWeights[item.id]?.id}
                onValueChange={(value) => {
                  const weightObj = item.product.weights?.find(
                    (w) => w.id === value
                  );
                  if (weightObj) {
                    setSelectedWeights((prev) => ({
                      ...prev,
                      [item.id]: { id: weightObj.id, price: weightObj.price },
                    }));
                    handleUpdateQty(item.id, item.count, weightObj.price);
                  }
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="เลือกน้ำหนัก / ราคาต่อน้ำหนัก" />
                </SelectTrigger>
                <SelectContent>
                  {item.product.weights?.map((w) => (
                    <SelectItem key={w.id} value={w.id}>
                      {w.weight} g - {formatPrice(w.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex-1 space-y-1">
                <div className="flex justify-between">
                  <Link
                    href={`/products/${item.product.id}`}
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    {item.product.title}
                  </Link>
                  <p className="font-semibold">
                    {selectedWeights[item.id]
                      ? formatPrice(selectedWeights[item.id].price * item.count)
                      : formatPrice(item.price)}
                  </p>
                </div>

                <div className="text-sm text-muted-foreground">
                  ประเภท: {item.product.category.name}
                </div>

                <div className="text-sm text-muted-foreground">
                  ราคาต่อหน่วย:{" "}
                  {selectedWeights[item.id]
                    ? formatPrice(selectedWeights[item.id].price)
                    : formatPrice(item.product.price)}
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={item.count <= 1 || isPending}
                      onClick={() =>
                        handleUpdateQty(
                          item.id,
                          item.count - 1,
                          selectedWeights[item.id]?.price ?? item.product.price
                        )
                      }
                    >
                      <Minus size={14} />
                    </Button>
                    <span>{item.count}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={item.count >= item.product.stock || isPending}
                      onClick={() =>
                        handleUpdateQty(
                          item.id,
                          item.count + 1,
                          selectedWeights[item.id]?.price ?? item.product.price
                        )
                      }
                    >
                      <Plus size={14} />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveItem(item.id)}
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
export default CartItems;

