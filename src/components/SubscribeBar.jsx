import React, { useState, useEffect } from 'react'

const ADMIN_API_BASE =
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5175'
    : 'https://www.f0undrteam.site'

export default function SubscribeBar() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return false
    if (localStorage.getItem('f0undr_subscribed') === '1') return true
    const snoozed = Number(localStorage.getItem('f0undr_sub_snoozed_until') || '0')
    return snoozed > Date.now()
  })

  useEffect(() => {
    if (dismissed) return
    const timer = setTimeout(() => {
      setVisible(true)
    }, 12000)
    return () => clearTimeout(timer)
  }, [dismissed])

  if (dismissed) return null

  function handleCancel() {
    localStorage.setItem('f0undr_sub_snoozed_until', String(Date.now() + 24 * 60 * 60 * 1000))
    setDismissed(true)
  }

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
      localStorage.setItem('f0undr_subscribed', '1')
      setStatus('done')
      setMessage('Subscribed! Thank you.')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Network error.')
    }
  }

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="fixed bottom-4 right-4 z-40 rounded-full border border-[#00f0ff]/40 bg-[#090a0f]/95 px-4 py-2 font-mono text-xs font-medium text-[#00f0ff] shadow-lg backdrop-blur-md hover:bg-[#00f0ff]/10"
      >
        Subscribe us
      </button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 w-80 rounded-xl border border-white/10 bg-[#090a0f]/95 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-mono text-xs font-semibold text-[#00f0ff]">subscribe us</span>
        <div className="flex items-center gap-2 text-[11px]">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="text-gray-400 hover:text-white"
          >
            Hide
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="text-gray-400 hover:text-red-400"
          >
            Cancel
          </button>
        </div>
      </div>
      <p className="mb-2.5 text-[11px] text-gray-400">
        Quick reminder — stay updated with zero spam.
      </p>

      <form onSubmit={handleSubscribe} className="flex items-center gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="w-full rounded-lg border border-white/15 bg-[#11131a] px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="shrink-0 rounded-lg bg-[#00f0ff] px-3.5 py-2 font-mono text-xs font-semibold text-[#090a0f] hover:opacity-90 disabled:opacity-50"
        >
          {status === 'loading' ? '...' : 'Subscribe'}
        </button>
      </form>
      {message && (
        <p className={`mt-1.5 text-xs ${status === 'error' ? 'text-red-400' : 'text-[#00f0ff]'}`}>
          {message}
        </p>
      )}
    </div>
  )
}
