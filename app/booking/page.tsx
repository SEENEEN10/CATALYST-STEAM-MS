"use client"
import React, { useState } from "react"

export default function BookingPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [quantity, setQuantity] = useState<number>(1)
  const [amount, setAmount] = useState<number>(100)
  const [method, setMethod] = useState("card")
  const [loading, setLoading] = useState(false)
  const [showIban, setShowIban] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (method === "bank") {
      setShowIban(true)
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, quantity, amount })
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Unable to create checkout session')
        setLoading(false)
      }
    } catch (err) {
      console.error(err)
      alert('Error creating checkout session')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-xl bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">Booking & Payment Demo (USD)</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input className="w-full border p-2 rounded" value={name} onChange={e=>setName(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input className="w-full border p-2 rounded" value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Quantity</label>
              <input className="w-full border p-2 rounded" type="number" min={1} value={quantity} onChange={e=>setQuantity(Number(e.target.value))} />
            </div>
            <div>
              <label className="block text-sm font-medium">Amount (USD per item)</label>
              <input className="w-full border p-2 rounded" type="number" min={1} value={amount} onChange={e=>setAmount(Number(e.target.value))} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Payment method</label>
            <select className="w-full border p-2 rounded" value={method} onChange={e=>setMethod(e.target.value)}>
              <option value="card">Card (Stripe Checkout)</option>
              <option value="bank">Bank transfer (IBAN / Manual)</option>
            </select>
          </div>

          <div className="pt-2">
            <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
              {loading ? 'Redirecting...' : 'Book & Pay'}
            </button>
          </div>
        </form>

        {showIban && (
          <div className="mt-6 p-4 border rounded bg-gray-50">
            <h2 className="font-medium">Bank transfer instructions</h2>
            <p className="text-sm mt-2">Please transfer the total amount ({quantity} × ${amount} = ${quantity * amount}) to the IBAN below. After transfer, email the payment receipt to the seller to confirm.</p>
            <div className="mt-3 bg-white p-3 rounded border">
              <p className="font-semibold">Bank name: Example Bank</p>
              <p className="font-semibold">IBAN: SA00 0000 0000 0000 0000 0000</p>
              <p className="font-semibold">Account name: Seller Name</p>
            </div>
            <p className="text-sm mt-2">(This is a demo — replace the IBAN above with your real IBAN before going live.)</p>
          </div>
        )}
      </div>
    </div>
  )
}
