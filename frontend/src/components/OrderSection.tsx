import type { ReactNode } from "react";

type OrderSectionProps = {
  hasOrderItems: boolean;
  totalPrice: number;
  children: ReactNode;
  showPaymentModal: () => void;
};

export default function OrderedItems({
  hasOrderItems,
  totalPrice,
  children,
  showPaymentModal,
}: OrderSectionProps) {
  return (
    <section id="order" className="order">
      {hasOrderItems && (
        <>
          <h2 className="order-title">Your order</h2>
          <ul className="order-list">{children}</ul>
          <hr className="order-hr" />
        </>
      )}
      <div
        className="total-price-container"
        style={{ marginTop: hasOrderItems ? "0" : "30px" }}
      >
        <span className="total-price">Total price:</span>
        <span className="order-price">${totalPrice}</span>
      </div>
      <button
        type="button"
        id="complete-order-btn"
        className="complete-order-btn"
        onClick={showPaymentModal}
        disabled={!hasOrderItems}
      >
        Complete order
      </button>
    </section>
  );
}
