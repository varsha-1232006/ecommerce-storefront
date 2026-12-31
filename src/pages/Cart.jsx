import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    grandTotal
  } = useCart();
  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty!</h2>
          <p>
            Looks like you haven't added anything yet.
          </p>
          <Link to="/" className="primary-btn">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">

      <div className="cart-heading">
        <div>
          <p className="section-tag">YOUR PURCHASES</p>
          <h1>Shopping Cart</h1>
        </div>

        <button
          className="clear-btn"
          onClick={clearCart}
        >
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">

        <section className="cart-items">

          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>

              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <h3>{item.title}</h3>

                <p>${item.price.toFixed(2)}</p>

                <div className="quantity-controls">

                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>

                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <strong className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </strong>

            </article>
          ))}

        </section>

        <aside className="order-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Total Items</span>
            <span>
              {cartItems.reduce(
                (total, item) => total + item.quantity,
                0
              )}
            </span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Grand Total</span>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>

          <button
            className="checkout-btn"
            onClick={() =>
              alert("Thank you! Checkout demo completed.")
            }
          >
            Proceed to Checkout
          </button>

          <Link to="/" className="continue-link">
            ← Continue Shopping
          </Link>

        </aside>

      </div>

    </main>
  );
}
