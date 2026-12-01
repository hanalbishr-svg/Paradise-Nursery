import React,{useState}from"react";import{useDispatch,useSelector}from"react-redux";import{addToCart,selectCartItems}from"./CartSlice";
export const products=[
["monstera","Monstera Deliciosa","Statement Plants",34,"Tropical split leaves.","photo-1614594975525-e45190c55d0b"],["fiddle","Fiddle Leaf Fig","Statement Plants",48,"Sculptural foliage for bright rooms.","photo-1509423350716-97f9360b4e09"],["rubber","Rubber Plant","Statement Plants",29,"Glossy leaves and a bold shape.","photo-1597055181300-a8e3c6ab7a9b"],["bird","Bird of Paradise","Statement Plants",56,"Big leaves with vacation energy.","photo-1593691509543-c55fb32e5cee"],["palm","Areca Palm","Statement Plants",39,"A soft, feathery palm.","photo-1597055181449-5a1b5c6f2a9c"],["calathea","Calathea Orbifolia","Statement Plants",42,"Silvery patterned leaves.","photo-1604762524889-3e2fcc145683"],
["snake","Snake Plant","Easy Care",22,"A forgiving favourite.","photo-1593482892290-f54927ae2b7b"],["zz","ZZ Plant","Easy Care",25,"Glossy foliage for low light.","photo-1632207691143-643e2f6f6c5d"],["pothos","Golden Pothos","Easy Care",18,"An easy trailing beauty.","photo-1612363148954-4f5f4e4e4b4f"],["spider","Spider Plant","Easy Care",16,"Playful arching leaves.","photo-1572688484438-313a6e50c333"],["peace","Peace Lily","Easy Care",24,"Elegant leaves and white blooms.","photo-1593691509543-c55fb32e5cee"],["jade","Jade Plant","Easy Care",15,"A cheerful succulent.","photo-1509423350716-97f9360b4e09"],
["aloe","Aloe Vera","Small & Sunny",14,"A sunny windowsill companion.","photo-1501004318641-b39e6451bec6"],["succulent","Succulent Trio","Small & Sunny",20,"Three petite plants.","photo-1485955900006-10f4d324d411"],["cactus","Desert Cactus","Small & Sunny",13,"A sculptural little plant.","photo-1459411552884-841db9b3cc2a"],["peperomia","Peperomia","Small & Sunny",19,"Compact textured foliage.","photo-1509423350716-97f9360b4e09"],["string","String of Pearls","Small & Sunny",23,"Trailing bead-like leaves.","photo-1497250681960-ef046c08a56e"],["fittonia","Fittonia","Small & Sunny",17,"Tiny leaves with contrasting veins.","photo-1501004318641-b39e6451bec6"]
].map(([id,name,category,price,description,img])=>({id,name,category,price,description,image:`https://images.unsplash.com/${img}?w=800&q=85`}));
const cats=["All Plants","Statement Plants","Easy Care","Small & Sunny"];

export default function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);
  const [cat, setCat] = useState(cats[0]);
  const [q, setQ] = useState("");

  const list = products.filter(
    (p) =>
      (cat === "All Plants" || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase())
  );

  const categories = cat === "All Plants"
    ? cats.slice(1)
    : [cat];

  return (
    <section className="shop">
      <div className="heading">
        <div>
          <small>FIND YOUR GREEN</small>
          <h2>Plants for every space</h2>
        </div>
        <input
          placeholder="Search plants..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="filters">
        {cats.map((c) => (
          <button
            className={cat === c ? "active" : ""}
            key={c}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {categories.map((category) => {
        const categoryProducts = list.filter(
          (p) => p.category === category
        );

        if (!categoryProducts.length) return null;

        return (
          <div key={category}>
            <h2 className="categoryHeading">{category}</h2>

            <div className="grid">
              {categoryProducts.map((p) => {
                const inCart = cart.some((i) => i.id === p.id);

                return (
                  <article className="card" key={p.id}>
                    <img src={p.image} alt={p.name} />

                    <div className="cardBody">
                      <small>{p.category}</small>
                      <h3>
                        {p.name}
                        <strong>${p.price}</strong>
                      </h3>
                      <p>{p.description}</p>

                      <button
                        disabled={inCart}
                        onClick={() => dispatch(addToCart(p))}
                      >
                        {inCart ? "Added to cart ✓" : "Add to cart ＋"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        );
      })}

      {!list.length && <p>No plants found.</p>}
    </section>
  );
}
