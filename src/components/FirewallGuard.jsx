import React, { useEffect, useState } from 'react'
import { ShieldAlert, Lock, Globe } from 'lucide-react'

const ADMIN_API_BASE =
  import.meta.env.VITE_ADMIN_API_URL ||
  (typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5175'
    : 'https://www.f0undrteam.site')

export default function FirewallGuard({ siteId = 'founder-order' }) {
  const [blockedState, setBlockedState] = useState(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let active = true

    async function checkAccess() {
      try {
        const email = localStorage.getItem('f0undr_user_email') || ''
        const phone = localStorage.getItem('f0undr_user_phone') || ''
        const res = await fetch(
          `${ADMIN_API_BASE}/api/blocklist/check?site=${encodeURIComponent(siteId)}&email=${encodeURIComponent(email)}&phone=${encodeURIComponent(phone)}`
        )
        const data = await res.json()
        if (active && data?.blocked && data.rule) {
          setBlockedState({ ip: data.ip || data.rule.value, rule: data.rule })
          return
        }

        const ipRes = await fetch('https://api.ipify.org?format=json')
        const ipData = await ipRes.json()
        if (ipData?.ip) {
          const pubCheck = await fetch(
            `${ADMIN_API_BASE}/api/blocklist/check?site=${encodeURIComponent(siteId)}&ip=${encodeURIComponent(ipData.ip)}&email=${encodeURIComponent(email)}&phone=${encodeURIComponent(phone)}`
          )
          const pubData = await pubCheck.json()
          if (active && pubData?.blocked && pubData.rule) {
            setBlockedState({ ip: ipData.ip, rule: pubData.rule })
          }
        }
      } catch {
        // Admin API offline — allow normal site rendering
      }
    }

    checkAccess()
    const interval = setInterval(checkAccess, 10000)
    const onCheckNow = () => checkAccess()
    window.addEventListener('f0undr:check-firewall', onCheckNow)
    return () => {
      active = false
      clearInterval(interval)
      window.removeEventListener('f0undr:check-firewall', onCheckNow)
    }
  }, [siteId])

  if (!blockedState) return null

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -ny * 14, y: nx * 18 })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#05060a] p-6 text-white"
      role="alertdialog"
      aria-modal="true"
      aria-label="You are blocked"
    >
      <style>{`
        @keyframes f0LockGrid {
          0% { transform: perspective(600px) rotateX(62deg) translateY(0); }
          100% { transform: perspective(600px) rotateX(62deg) translateY(48px); }
        }
        @keyframes f0LockCube {
          0% { transform: rotateX(-16deg) rotateY(0deg); }
          100% { transform: rotateX(-16deg) rotateY(360deg); }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[40%] opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(239,68,68,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,68,68,0.16) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          animation: 'f0LockGrid 8s linear infinite',
        }}
      />

      <div
        className="relative z-10 w-full max-w-xl text-center"
        style={{ perspective: '1100px' }}
      >
        <div
          className="rounded-2xl border border-red-500/40 bg-[#0c0e16]/90 p-8 shadow-[0_30px_90px_rgba(239,68,68,0.22)] backdrop-blur-xl transition-transform duration-150 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center"
            style={{ transform: 'translateZ(48px)', transformStyle: 'preserve-3d' }}
          >
            <div
              className="relative h-16 w-16"
              style={{
                transformStyle: 'preserve-3d',
                animation: 'f0LockCube 10s linear infinite',
              }}
            >
              {[
                'translateZ(32px)',
                'rotateY(180deg) translateZ(32px)',
                'rotateY(-90deg) translateZ(32px)',
                'rotateY(90deg) translateZ(32px)',
                'rotateX(90deg) translateZ(32px)',
                'rotateX(-90deg) translateZ(32px)',
              ].map((tf, idx) => (
                <div
                  key={idx}
                  className="absolute inset-0 flex items-center justify-center border border-red-500/60 bg-red-500/10 backdrop-blur-sm"
                  style={{ transform: tf }}
                >
                  {idx === 0 && <ShieldAlert className="h-8 w-8 text-red-500" />}
                  {idx === 1 && <Lock className="h-8 w-8 text-red-500" />}
                </div>
              ))}
            </div>
          </div>

          <h1
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
            style={{ transform: 'translateZ(36px)' }}
          >
            You are blocked
          </h1>

          <p
            className="mx-auto mt-3 max-w-md text-sm text-gray-400"
            style={{ transform: 'translateZ(24px)' }}
          >
            {blockedState.rule.reason || 'Access denied by f0undr Security Firewall'}
          </p>

          <div
            className="mt-8 space-y-2.5 rounded-xl border border-red-500/30 bg-[#07080d] p-4 text-left text-xs"
            style={{ transform: 'translateZ(30px)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Blocked IP address</span>
              <span className="font-mono text-sm font-semibold text-red-400">
                {blockedState.ip}
              </span>
            </div>
            {blockedState.rule.type === 'email' && (
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Blocked email</span>
                <span className="font-mono text-sm font-semibold text-red-400">
                  {blockedState.rule.value}
                </span>
              </div>
            )}
            {blockedState.rule.type === 'phone' && (
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Blocked phone</span>
                <span className="font-mono text-sm font-semibold text-red-400">
                  {blockedState.rule.value}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
              <span className="inline-flex items-center gap-1.5 text-gray-400">
                <Globe className="h-3.5 w-3.5" />
                Protected host
              </span>
              <span className="font-mono text-gray-200">order.founderteam.site</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
