import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { cartItems, subtotal } = useCart();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const preparedCart = cartItems.map((item) => ({
        ...item,
        image: item.image.url || item.image,
      }));
            const { data } = await api.post('/orders/checkout-session', {
              cart: preparedCart,
              form,
            });
          } catch (error) {
            toast.error('Checkout failed. Please try again.');
          }
        };
      
        return (
          <div>
            <h1>Checkout</h1>
            {/* Add your checkout form and summary here */}
          </div>
        );
      };