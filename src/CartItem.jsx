import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

export default function CartItem({ onContinueShopping }) {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const unitPrice = item => Number.parseFloat(item.cost.replace('$', ''));
  const calculateTotalCost = item => unitPrice(item) * item.quantity;
  const calculateTotalAmount = () => cart.reduce((sum, item) => sum + calculateTotalCost(item), 0);
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleIncrement = item => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };
  const handleDecrement = item => {
    if (item.quantity > 1) dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    else dispatch(removeItem(item.name));
  };
  const handleRemove = item => dispatch(removeItem(item.name));
  const handleContinueShopping = event => onContinueShopping(event);

  return (
    <main className="cart-container">
      <div className="section-heading">
        <p className="eyebrow">Your selection</p>
        <h1>Shopping Cart</h1>
        <p aria-live="polite">Total plants: <strong>{totalQuantity}</strong></p>
      </div>
      <div className="cart-layout">
        <section className="cart-items" aria-label="Plants in your cart">
          {cart.length === 0 && <div className="empty-cart"><h2>Your cart is waiting for a little green.</h2><p>Browse the collection to find your first plant.</p></div>}
          {cart.map(item => (
            <article className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h2>{item.name}</h2>
                <p>Unit price: ${unitPrice(item).toFixed(2)}</p>
                <div className="quantity-control" aria-label={`${item.name} quantity`}>
                  <button aria-label={`Decrease ${item.name} quantity`} onClick={() => handleDecrement(item)}>−</button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button aria-label={`Increase ${item.name} quantity`} onClick={() => handleIncrement(item)}>+</button>
                </div>
                <button className="cart-item-delete" aria-label={`Delete ${item.name}`} onClick={() => handleRemove(item)}>Delete</button>
              </div>
              <p className="cart-item-total">Subtotal<br /><strong>${calculateTotalCost(item).toFixed(2)}</strong></p>
            </article>
          ))}
        </section>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div><span>Number of plants</span><strong>{totalQuantity}</strong></div>
          <div className="total-row"><span>Total Cart Amount</span><strong>${calculateTotalAmount().toFixed(2)}</strong></div>
          <button className="checkout-button" onClick={() => setCheckoutMessage('Coming Soon — checkout will be available in a future update.')}>Checkout</button>
          {checkoutMessage && <p role="status" className="checkout-message">{checkoutMessage}</p>}
          <button className="continue-shopping" onClick={handleContinueShopping}>Continue Shopping</button>
        </aside>
      </div>
    </main>
  );
}
