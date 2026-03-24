Booking demo (Stripe Checkout + manual IBAN)

Quick setup for the local demo added at `/booking`:

- Install dependencies:

```bash
npm install
```

- Add environment variables (create `.env.local` from the example):

```
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- Run the Next dev server:

```bash
npm run dev
```

- Open `http://localhost:3000/booking` and try the form. Select "Card (Stripe Checkout)" to be redirected to Stripe's hosted checkout. Use Stripe test card `4242 4242 4242 4242`.

Notes:
- This is a minimal demo for local testing. Replace the IBAN placeholder in `/app/booking/page.tsx` before going live.
- For production you should set up webhooks to validate payments and create persistent orders in a database.
