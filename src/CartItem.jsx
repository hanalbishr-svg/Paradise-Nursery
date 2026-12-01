
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  clearCart,
  selectCartItems,
  selectCartTotal
} from "./CartSlice";

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (!items.length) {
    return (
      <section className="cart empty">
        <h2>Your cart is taking a little nap.</h2>
        <p>Add a plant or two and they will show up here.</p>
        <button onClick={onContinueShopping}>
          Explore plants
        </button>
      </section>
    );
  }

  return (
    <section className="cart">
      <header>
        <div>
          <small>READY TO GROW?</small>
          <h2>Your shopping cart</h2>
        </div>
        <button className="plain" onClick={() => dispatch(clearCart())}>
          Clear cart
        </button>
      </header>

      <div className="cartLayout">
        <div>
          {items.map((item) => (
            <article className="cartRow" key={item.id}>
              <img
                className="cartItemImage"
                src={item.image}
                alt={item.name}
              />

              <div>
                <h3 className="cartItemName">{item.name}</h3>
                <small>{item.category}</small>
                <p className="cartItemUnitPrice">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              <div className="qty">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                >
                  −
                </button>

                {item.quantity}

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                >
                  ＋
                </button>
              </div>

              <div>
                ${(item.price * item.quantity).toFixed(2)}
                <button
                  className="remove"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside>
          <h3>Order summary</h3>

          <p>
            <span>
              Items ({items.reduce((sum, item) => sum + item.quantity, 0)})
            </span>
            <b>${total.toFixed(2)}</b>
          </p>

          <p>
            <span>Delivery</span>
            <b>Free</b>
          </p>

          <hr />

          <h3>
            Total <b>${total.toFixed(2)}</b>
          </h3>

          <button onClick={() => alert("Thank you! Checkout is coming soon.")}>
            Checkout
          </button>

          <small>Taxes calculated at checkout.</small>
        </aside>
      </div>

      <button className="plain" onClick={onContinueShopping}>
        ← Continue shopping
      </button>
    </section>
  );
}
