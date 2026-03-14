import Stripe from "stripe";

const stripeKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeKey ? new Stripe(stripeKey) : null;

export const createCheckoutSession = async (req, res) => {
  const { cartItems, shippingAddress } = req.body;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: cartItems.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          images: [item.image],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })),
    metadata: {
      userId: req.user._id.toString(),
      shippingAddress: JSON.stringify(shippingAddress),
      cartItems: JSON.stringify(cartItems),
    },
  });

  res.json({ url: session.url });
};

export const confirmOrder = async (req, res) => {
  const { sessionId } = req.body;

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (!session || session.payment_status !== 'paid') {
    return res.status(400).json({ message: 'Payment not completed' });
  }

  const existingOrder = await Order.findOne({ stripeSessionId: sessionId });
  if (existingOrder) {
    return res.json(existingOrder);
  }

  const cartItems = JSON.parse(session.metadata.cartItems);
  const shippingAddress = JSON.parse(session.metadata.shippingAddress);
  const totalPrice = session.amount_total / 100;

  const order = await Order.create({
    user: session.metadata.userId,
    orderItems: cartItems.map((item) => ({
      product: item._id,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    })),
    shippingAddress,
    stripeSessionId: sessionId,
    totalPrice,
  });

  for (const item of cartItems) {
    const product = await Product.findById(item._id);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
      await product.save();
    }
  }

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getAllOrders = async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};