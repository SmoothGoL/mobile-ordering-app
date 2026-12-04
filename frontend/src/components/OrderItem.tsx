import type { OrderedItem } from "../hooks/useCart";

type OrderItemProps = {
  item: OrderedItem;
  onAddItem: (itemId: number) => void;
  onDecrementItem: (itemId: number) => void;
  onRemoveItem: (itemId: number) => void;
};

export default function OrderItem({
  item,
  onAddItem,
  onDecrementItem,
  onRemoveItem,
}: OrderItemProps) {
  return (
    <li className="order-item-container" key={item.id}>
      <span className="order-item">
        {item.name} <span className="order-quantity">x{item.quantity}</span>
      </span>
      <div className="quantity-controls">
        <button
          type="button"
          className="qty-btn"
          aria-label={`Decrease ${item.name} quantity`}
          onClick={() => onDecrementItem(item.id)}
        >
          -
        </button>
        <button
          type="button"
          className="qty-btn"
          aria-label={`Increase ${item.name} quantity`}
          onClick={() => onAddItem(item.id)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="remove-btn"
        aria-label={`Remove ${item.name} from order`}
        onClick={() => onRemoveItem(item.id)}
      >
        remove
      </button>
      <span className="order-price">${item.subtotal}</span>
    </li>
  );
}
