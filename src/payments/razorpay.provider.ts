import Razorpay from 'razorpay';

let razorpayClient: Razorpay | null = null;

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

if (!keyId || !keySecret) {
  console.log(
    '⚠️ Razorpay disabled: Missing RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET',
  );
} else {
  razorpayClient = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  console.log('✅ Razorpay initialized successfully');
}

export { razorpayClient };
