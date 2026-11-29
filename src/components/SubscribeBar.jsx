import React, { useState } from 'react'

const ADMIN_API_BASE =
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5175'
    : 'https://www.f0undrteam.site'

export default function SubscribeBar() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function handleSubscribe(e) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return

    setStatus('loading')
    setMessage('')
    try {
      localStorage.setItem('f0undr_user_email', trimmed)
      window.dispatchEvent(new Event('f0undr:check-firewall'))

      const res = await fetch(`${ADMIN_API_BASE}/api/subscribers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          siteId: 'founder-order',
          sourceSite: 'order.f0undrteam.site',
        }),
      })
      const data = await res.json()
      if (data?.blocked) {
        window.dispatchEvent(new Event('f0undr:check-firewall'))
        return
      }
      if (!res.ok || !data?.ok) {
        setStatus('error')
        setMessage(data?.error || 'Could not subscribe.')
        return
      }
      setStatus('done')
      setMessage('Subscribed!')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Network error.')
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 w-72 rounded-xl border border-white/15 bg-[#0d1018]/95 p-3.5 shadow-2xl backdrop-blur-md">
      <div className="mb-2 text-xs font-semibold text-white">Subscribe us</div>
      <form onSubmit={handleSubscribe} className="flex items-center gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="w-full rounded-lg border border-white/15 bg-[#07090f] px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:border-cyan-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="shrink-0 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-black hover:opacity-90 disabled:opacity-50"
        >
          {status === 'loading' ? '...' : 'Subscribe'}
        </button>
      </form>
      {message && (
        <p className={`mt-1.5 text-xs ${status === 'error' ? 'text-red-400' : 'text-cyan-400'}`}>
          {message}
        </p>
      )}
    </div>
  )
}
