function Navbar({ cartCount }) {
  return (
    <nav>
      <h2>MyShop</h2>

      <button>
        🛒 Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;