'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function CompleteProfilePage() {
  const router = useRouter()

  const [firstName, setFirstName] = useState('')
  const [middleName, setMiddleName] = useState('')
  const [lastName, setLastName] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')
  const [genderId, setGenderId] = useState('')
  const [addressId, setAddressId] = useState('')

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCompleteProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return

    setLoading(true)
    setError('')
    setMessage('')

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      setError('You must be logged in to complete your profile.')
      setLoading(false)
      return
    }

    const { error: upsertError } = await supabase
      .from('usersinformation')
      .upsert({
        id: user.id,
        first_name: firstName,
        middle_name: middleName || null,
        last_name: lastName,
        age: age ? Number(age) : null,
        email,
        gender_id: genderId ? Number(genderId) : null,
        address_id: addressId ? Number(addressId) : null,
      })

    if (upsertError) {
      setError(upsertError.message)
      setLoading(false)
      return
    }

    setMessage('Profile saved successfully.')
    setLoading(false)
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleCompleteProfile}
        className="w-full max-w-md border rounded-xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-semibold">Complete Profile</h1>

        <input
          type="text"
          placeholder="First name"
          className="w-full border rounded px-3 py-2"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Middle name (optional)"
          className="w-full border rounded px-3 py-2"
          value={middleName}
          onChange={(e) => setMiddleName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Last name"
          className="w-full border rounded px-3 py-2"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          className="w-full border rounded px-3 py-2"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          min={0}
          max={130}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded px-3 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Gender ID"
          className="w-full border rounded px-3 py-2"
          value={genderId}
          onChange={(e) => setGenderId(e.target.value)}
        />

        <input
          type="number"
          placeholder="Address ID"
          className="w-full border rounded px-3 py-2"
          value={addressId}
          onChange={(e) => setAddressId(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white rounded px-3 py-2 disabled:opacity-60"
        >
          {loading ? 'Saving...' : 'Save Profile'}
        </button>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-green-700">{message}</p>}
      </form>
    </main>
  )
}