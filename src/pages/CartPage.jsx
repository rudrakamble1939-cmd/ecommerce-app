function CartPage({ cart }) {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              margin: "20px 0",
              padding: "20px",
            }}
          >
            <img
              src={item.image}
              width="200"
            />

            <h2>{item.name}</h2>

            <p>{item.description}</p>

            <h3>₹{item.price}</h3>
          </div>
        ))
      )}
    </div>
  );
}

export default CartPage;