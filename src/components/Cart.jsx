function Cart({ cart }) {
  return (
    <div className="cart-section">
      <h1>🛒 Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="cart-item"
        >
          <img
            src={item.image}
            alt={item.name}
          />

          <div>
            <h2>{item.name}</h2>

            <p>{item.description}</p>

            <h3>₹{item.price}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;