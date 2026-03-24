import React from "react"

export default function CancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-xl bg-white rounded-lg shadow p-6 text-center">
        <h1 className="text-2xl font-semibold mb-4">Payment canceled</h1>
        <p className="mb-2">Your payment was canceled. No charge was made.</p>
      </div>
    </div>
  )
}
