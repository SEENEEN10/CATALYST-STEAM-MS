import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripeSecret = process.env.STRIPE_SECRET_KEY || ''
const stripe = new Stripe(stripeSecret, { apiVersion: '2022-11-15' })

export async function POST(req: Request) {
  if (!stripeSecret) {
    return NextResponse.json({ error: 'Missing STRIPE_SECRET_KEY in env' }, { status: 500 })
  }

  const body = await req.json()
  const { name, email, quantity = 1, amount = 100 } = body

  const unitAmount = Math.round(Number(amount) * 100)

  try {
    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: { name: 'Booking — CATALYST-STEAM' },
            unit_amount: unitAmount,
          },
          quantity: Number(quantity),
        },
      ],
      customer_email: email,
      success_url: `${origin}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/booking/cancel`,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Stripe session creation failed' }, { status: 500 })
  }
}
