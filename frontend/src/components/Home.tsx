import { useState } from "react";
import MenuList from "./MenuList";
import MenuItem from "./MenuItem";
import OrderSection from "./OrderSection";
import OrderItem from "./OrderItem";
import PaymentModal from "./PaymentModal";
import ThankYouMessage from "./ThankYouMessage";
import { menuArray } from "../assets/data";
import type { Cart } from "../hooks/useCart";

type HomeProps = {
  cart: Cart;
};

export default function Home({ cart }: HomeProps) {
  const {
    orderedItems,
    totalPrice,
    addToCart,
    decrementItem,
    removeFromCart,
    clearCart,
  } = cart;
  const [hasActiveOrder, setHasActiveOrder] = useState(orderedItems.length > 0);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [completedOrderName, setCompletedOrderName] = useState<string | null>(
    null,
  );

  function handleAddItem(itemId: number) {
    addToCart(itemId);
    setHasActiveOrder(true);
    setCompletedOrderName(null);
  }

  function completePayment(paymentFormData: FormData) {
    const rawName = paymentFormData.get("name");
    const name = typeof rawName === "string" ? rawName.trim() : "";
    if (!name) return;
    clearCart();
    setHasActiveOrder(false);
    setIsPaymentModalOpen(false);
    setCompletedOrderName(name);
  }

  function handleClosePaymentModal() {
    setIsPaymentModalOpen(false);
  }

  function showPaymentModal() {
    setIsPaymentModalOpen(true);
  }

  return (
    <>
      <main>
        <MenuList>
          {menuArray.map((menuItem) => (
            <MenuItem
              onAddItem={handleAddItem}
              key={menuItem.id}
              item={menuItem}
            />
          ))}
        </MenuList>
        {hasActiveOrder && (
          <OrderSection
            hasOrderItems={orderedItems.length > 0}
            totalPrice={totalPrice}
            showPaymentModal={showPaymentModal}
          >
            {orderedItems.map((item) => (
              <OrderItem
                item={item}
                key={item.id}
                onAddItem={handleAddItem}
                onDecrementItem={decrementItem}
                onRemoveItem={removeFromCart}
              />
            ))}
          </OrderSection>
        )}
        {completedOrderName !== null && (
          <ThankYouMessage userName={completedOrderName} />
        )}
      </main>
      <PaymentModal
        onPaymentComplete={completePayment}
        onClose={handleClosePaymentModal}
        isVisible={isPaymentModalOpen}
      />
    </>
  );
}
