import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="card overflow-hidden">
      <Link to={`/products/${product._id}`}>
        <img
          src={product.image.url}
          alt={product.name}
          className="h-80 w-full object-cover"
        />
      </Link>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-slate-500">{product.category}</p>
        <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          <button className="btn-primary" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;