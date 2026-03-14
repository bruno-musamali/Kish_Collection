function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-purple-600">Kish Collection</h1>

        <div className="space-x-6">
          <a href="#" className="hover:text-purple-600">Home</a>
          <a href="#" className="hover:text-purple-600">Products</a>
          <a href="#" className="hover:text-purple-600">Cart</a>
          <a href="#" className="hover:text-purple-600">Login</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 bg-purple-100">
        <h2 className="text-5xl font-bold mb-6">Welcome to Kish Collection</h2>
        <p className="text-lg mb-8">Modern fashion & accessories</p>

        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700">
          Shop Now
        </button>
      </section>

      {/* Product Section */}
      <section className="p-10">
        <h3 className="text-3xl font-bold mb-8 text-center">Featured Products</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white shadow-md rounded-lg p-4">
            <img
              src="https://via.placeholder.com/300"
              alt="product"
              className="rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold">Stylish Sunglasses</h4>
            <p className="text-gray-600">$29.99</p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-4">
            <img
              src="https://via.placeholder.com/300"
              alt="product"
              className="rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold">Luxury Handbag</h4>
            <p className="text-gray-600">$79.99</p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-4">
            <img
              src="https://via.placeholder.com/300"
              alt="product"
              className="rounded-lg mb-4"
            />
            <h4 className="text-xl font-semibold">Classic Watch</h4>
            <p className="text-gray-600">$99.99</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default App;