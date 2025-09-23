import { authCheck } from "@/features/auths/db/auths";
import { getUserCart } from "@/features/carts/db/carts";
import CheckoutForm from "@/features/orders/components/checkout-form";
import CheckoutSummary from "@/features/orders/components/checkout-summary";
import { CreditCard } from "lucide-react";
import { redirect } from "next/navigation";

const CheckoutPage = async () => {
  const user = await authCheck();

  if (!user) {
    redirect("/auth/signin");
  }

  const cart = await getUserCart(user.id);

  if (!cart || cart.products.length === 0) {
    redirect("/cart");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* <h1 className="text-2xl font-bold mb-6">ชำระเงิน</h1> */}
      <div className="flex items-center gap-3 mb-8">
        {/* ไอคอนวงกลม */}
        <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md">
          <CreditCard size={24} />
        </div>

        {/* หัวข้อ */}
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 drop-shadow-sm tracking-wide">
          ชำระเงิน
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CheckoutForm user={user} />
        </div>
        <div className="lg:col-span-1">
          <CheckoutSummary cart={cart} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
