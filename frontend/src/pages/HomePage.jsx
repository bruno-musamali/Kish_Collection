import { useEffect, useState } from 'react';
// Add any required imports for Loader and ProductCard
// import Loader from '../components/Loader';
// import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    // Simulate fetching featured products
    setTimeout(() => {
      setFeatured([
        { _id: 1, name: 'Dress' },
        { _id: 2, name: 'Jacket' },
        { _id: 3, name: 'Accessory' },
        { _id: 4, name: 'Shoes' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div>
      <section className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6">Discover Your Style</h1>
            <p className="mb-8 text-lg text-slate-600">
              Shop the latest trends in fashion, curated just for you.
            </p>
            <div className="flex gap-4">
              <a href="#featured" className="btn-primary">Shop now</a>
              <a href="#testimonials" className="btn-secondary border-white text-white">See reviews</a>
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop"
              alt="Fashion hero"
              className="h-[500px] w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="featured" className="container-custom py-16">
        <h2 className="text-3xl font-bold">Featured Products</h2>
        {loading ? (
          <div>Loading...</div>
          // <Loader />
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <div key={product._id} className="card p-6">{product.name}</div>
              // <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="container-custom py-16">
        <h2 className="text-3xl font-bold">Categories</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {['Dresses', 'Jackets', 'Accessories'].map((item) => (
            <div key={item} className="card p-8 text-center">
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="mt-2 text-slate-600">Curated {item.toLowerCase()} for every season.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="bg-white py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold">What customers say</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              'Beautiful products and amazing quality.',
              'Fast delivery and very stylish pieces.',
              'The store feels premium and easy to use.',
            ].map((quote, index) => (
              <div key={index} className="card p-6">
                <p className="text-slate-700">“{quote}”</p>
                <p className="mt-4 text-sm font-semibold">Happy Customer</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-custom py-16">
        <div className="card p-8 md:p-10">
          <h2 className="text-3xl font-bold">Join our newsletter</h2>
          <p className="mt-3 text-slate-600">Get updates on offers, new drops, and exclusive style tips.</p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row">
            <input className="input" placeholder="Enter your email" />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;