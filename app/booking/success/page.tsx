import React from "react"

export default function SuccessPage({ searchParams }: { searchParams?: { session_id?: string } }) {
  const sessionId = searchParams?.session_id
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-xl bg-white rounded-lg shadow p-6 text-center">
        <h1 className="text-2xl font-semibold mb-4">Thank you — Booking confirmed</h1>
        <p className="mb-2">Your payment was successful. We'll begin processing your order; estimated shipping 20–30 days from payment receipt.</p>
        {sessionId && <p className="text-sm text-gray-600">Session: {sessionId}</p>}
      </div>
    </div>
  )
}
