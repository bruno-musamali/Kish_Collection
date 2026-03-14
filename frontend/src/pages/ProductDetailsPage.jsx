import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <div className="container-custom py-12">Product not found.</div>;

  return (
    <div className="container-custom py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <img src={product.image.url} alt={product.name} className="w-full rounded-3xl object-cover" />
        <div>
          <p className="text-sm uppercase tracking-wide text-slate-500">{product.category}</p>
          <h1 className="mt-2 text-4xl font-bold">{product.name}</h1>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <p className="mt-6 text-2xl font-bold">${product.price.toFixed(2)}</p>
          <p className="mt-3 text-sm text-slate-500">Stock: {product.stock}</p>
          <div className="mt-6 flex items-center gap-4">
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="input max-w-24"
            />
            <button className="btn-primary" onClick={() => addToCart(product, qty)}>
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;