import { Link, useNavigate } from 'react-router-dom';

function CartPage({ cartItems = [], userInfo, updateQuantity, removeFromCart, subtotal }) {
  const navigate = useNavigate();

  const checkoutHandler = () => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold">Your Cart</h1>
      {cartItems.length === 0 ? (
        <div className="mt-6">Your cart is empty. <Link to="/products" className="font-semibold">Go shopping</Link></div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="card flex gap-4 p-4">
                <img src={item.image.url || item.image} alt={item.name} className="h-28 w-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="mt-1 text-slate-600">${item.price.toFixed(2)}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <input
                      type="number"
                      min="1"
                      className="input max-w-24"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                    />
                    <button className="btn-secondary" onClick={() => removeFromCart(item._id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card h-fit p-6">
            <h2 className="text-xl font-bold">Order Summary</h2>
            <div className="mt-4 flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal?.toFixed(2) ?? '0.00'}</span>
            </div>
            <button className="btn-primary mt-6 w-full" onClick={checkoutHandler}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;