import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });

export const createPaymentIntent = async (amount, currency = 'usd') => {
  return stripe.paymentIntents.create({
    amount,
    currency
  });
};

export const handlePaymentWebhook = (req) => {
  const sig = req.headers['stripe-signature'];
  return stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
};