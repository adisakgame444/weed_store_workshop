// import { Cart } from "@prisma/client";
// import { ProductType } from "./product";

// export interface CartItem {
//   id: string;
//   count: number;
//   price: number;
//   product: ProductType;
//   selectedWeightId?: string;
//   defaultWeight?: number;
// }

// export interface CartType extends Cart {
//   items: CartItem[];
//   itemCount: number;
//   cartTotal: number; // ราคารวมทั้งหมด
// }

import { Cart } from "@prisma/client";
import { ProductType } from "./product";

export interface CartItem {
  id: string;
  count: number; // จำนวนสินค้าในตะกร้า
  price: number; // ราคาต่อหน่วย
  product: ProductType; // ข้อมูลสินค้า
  selectedWeightId?: string; // น้ำหนักที่ผู้ใช้เลือก (optional)
  defaultWeight?: number; // น้ำหนัก default ของสินค้า (optional)
}

export interface CartType extends Cart {
  items: CartItem[]; // รายการสินค้าทั้งหมด
  itemCount: number; // จำนวนสินค้าทั้งหมด
  cartTotal: number; // ราคารวมทั้งหมด
}
