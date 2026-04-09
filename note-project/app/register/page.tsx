'use client'


import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'



export default function RegisterPage () {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)



    const [cooldownUntil, setCooldownUntil] = useState<number | null>(null)


    const handleRegister = async (e: React.FormEvent) => {
      e.preventDefault()
      // Guard 1: prevent double-click / repeated submit
      if (loading) return
      // Guard 2: cooldown window
      const now = Date.now()
      if (cooldownUntil && now < cooldownUntil) {
        const secs = Math.ceil((cooldownUntil - now) / 1000)
        setMessage(`Please wait ${secs}s before trying again.`)
        return
      }
      setLoading(true)
      setMessage('Creating your account...')
      const { error } = await supabase.auth.signUp({
        email, // ideally rename username -> email
        password,
      })
      if (error) {
        const msg = error.message.toLowerCase()
        // Guard 3: friendly rate-limit handling
        if (
          msg.includes('rate limit') ||
          msg.includes('too many requests') ||
          msg.includes('email rate limit exceeded')
        ) {
          const retryMs = 60_000 // 60 seconds cooldown
          setCooldownUntil(Date.now() + retryMs)
          setMessage('Too many attempts. Please wait 60s before trying again.')
        } else {
          setMessage(error.message)
        }
        setLoading(false)
        return
      }
      setMessage('Check your email to confirm your account.')
      setCooldownUntil(Date.now() + 15_000) // optional short success cooldown
      setLoading(false)
    }

    return (
        <main className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-sm border rounded-xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-semibold">Create account</h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded px-3 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded px-3 py-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white rounded px-3 py-2 disabled:opacity-60"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
        {message && <p className="text-sm text-gray-700">{message}</p>}
        <p className="text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline">
            Login
          </Link>
        </p>
      </form>
    </main>
    )
}