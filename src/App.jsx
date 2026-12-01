
import React, { useState } from "react";
import { useSelector } from "react-redux";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";
import { selectCartCount } from "./CartSlice";

export default function App() {
  const [page, setPage] = useState("home");
  const count = useSelector(selectCartCount);

  const go = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="top">
        A greener home starts here ✿ Free delivery on every order
      </div>

      <nav>
        <button className="logo" onClick={() => go("home")}>
          ✿ paradise<em>nursery</em>
          <small>GROW A LITTLE HAPPINESS</small>
        </button>

        <div>
          <button onClick={() => go("home")}>Home</button>
          <button onClick={() => go("plants")}>Plants</button>
          <button onClick={() => go("about")}>About us</button>
        </div>

        <button className="cartNav" onClick={() => go("cart")}>
          ♧ Cart <b>{count}</b>
        </button>
      </nav>

      {page === "home" && (
        <>
          <section className="hero">
            <div>
              <small>BRING NATURE CLOSER</small>
              <h1>
                Make room
                <br />
                for <i>something</i>
                <br />
                <i>beautiful.</i>
              </h1>
              <p>
                Thoughtful plants for slower mornings, brighter rooms,
                and everyday little joys.
              </p>
              <button onClick={() => go("plants")}>
                Get Started ↗
              </button>
            </div>
          </section>

          <div className="benefits">
            <span>☀ Picked with care Healthy plants, happy homes</span>
            <span>♧ For every plant parent Easy-care to statement greens</span>
            <span>♡ Growing together Guidance for your green journey</span>
          </div>

          <ProductList />
        </>
      )}

      {page === "plants" && <ProductList />}

      {page === "cart" && (
        <CartItem onContinueShopping={() => go("plants")} />
      )}

      {page === "about" && <AboutUs />}

      <footer>
        <div>
          <h2>✿ paradise nursery</h2>
          <p>Helping you find your happy place, one plant at a time.</p>
        </div>

        <div>
          <b>Explore</b>
          <p>Shop plants · Our story</p>
        </div>

        <div>
          <b>Need a hand?</b>
          <p>hello@paradisenursery.example</p>
        </div>

        <small>
          © {new Date().getFullYear()} Paradise Nursery · GROW WELL. LIVE WELL.
        </small>
      </footer>
    </>
  );
}
