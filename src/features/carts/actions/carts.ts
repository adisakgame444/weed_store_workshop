"use server";

import { db } from "@/lib/db";
import {
  addToCart,
  clearCart,
  removeFromCart,
  // updateCartItem,
} from "../db/carts";

export const addToCartAction = async (formData: FormData) => {
  const data = {
    productId: formData.get("product-id") as string,
    count: parseInt(formData.get("count") as string) || 1,
  };

  const result = await addToCart(data);

  if (result && result.message) {
    return {
      success: false,
      message: result.message,
    };
  } else {
    return {
      success: true,
      message: "เพิ่มสินค้าลงตะกร้าเรียบร้อยแล้ว",
    };
  }
};

// export const updateCartItemAction = async (formData: FormData) => {
//   const data = {
//     cartItemId: formData.get("cart-item-id") as string,
//     newCount: parseInt(formData.get("new-count") as string) || 1,
//   };

//   const result = await updateCartItem(data);

//   if (result && result.message) {
//     return {
//       success: false,
//       message: result.message,
//     };
//   }
// };

// export async function updateCartItemAction(formData: FormData) {
//   const itemId = formData.get("cart-item-id") as string;
//   const newCount = Number(formData.get("new-count"));
//   const newPricePerWeight = formData.get("price-per-weight");

//   if (!itemId || !newCount) {
//     return { success: false, message: "ข้อมูลไม่ถูกต้อง" };
//   }

//   const pricePerWeight = newPricePerWeight
//     ? Number(newPricePerWeight)
//     : undefined;

//   const item = await db.cartItem.update({
//     where: { id: itemId },
//     data: {
//       count: newCount,
//       // ✅ อัปเดตราคาต่อน้ำหนัก (บันทึกลงฟิลด์ price เดิม)
//       ...(pricePerWeight !== undefined && { price: pricePerWeight }),
//     },
//     include: {
//       product: {
//         include: { weights: true, images: true, category: true },
//       },
//     },
//   });

//   return { success: true, item };
// }

export async function updateCartItemAction(formData: FormData) {
  const itemId = formData.get("cart-item-id") as string;
  const newCount = Number(formData.get("new-count"));
  const newPrice = formData.get("new-price");

  if (!itemId || !newCount) {
    return { success: false, message: "ข้อมูลไม่ถูกต้อง" };
  }

  const pricePerWeight = newPrice ? Number(newPrice) : undefined;

  const item = await db.cartItem.update({
    where: { id: itemId },
    data: {
      count: newCount,
      // ✅ บันทึก price ลง DB
      ...(pricePerWeight !== undefined && { price: pricePerWeight }),
    },
    include: {
      product: {
        include: { weights: true, images: true, category: true },
      },
    },
  });

  return { success: true, item };
}


export const removeFromCartAction = async (cartItemId: string) => {
  const result = await removeFromCart(cartItemId);

  if (result && result.message) {
    return {
      success: false,
      message: result.message,
    };
  }
};

export const clearCartAction = async () => {
  const result = await clearCart();

  if (result && result.message) {
    return {
      success: false,
      message: result.message,
    };
  } else {
    return {
      success: true,
      message: "ล้างตะกร้าเรียบร้อยแล้ว",
    };
  }
};
