'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      setEmail(user.email ?? '')
      setLoading(false)
    }

    checkUser()
  }, [router])

  const handleLogout = async () =>{
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
    
  }


  
  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-6 md:p-10">
        {/* Header */}
        <header className="bg-white border rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Welcome back, {email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 transition"
          >
            Logout
          </button>
        </header>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Notes</p>
            <h2 className="text-2xl font-semibold mt-2">0</h2>
          </div>

          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500">Completed Tasks</p>
            <h2 className="text-2xl font-semibold mt-2">0</h2>
          </div>

          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Items</p>
            <h2 className="text-2xl font-semibold mt-2">0</h2>
          </div>
        </section>

        {/* Main content */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
          <div className="lg:col-span-2 bg-white border rounded-2xl p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">Recent Notes</h3>
            <p className="text-sm text-gray-600 mt-2">
              You don&apos;t have notes yet. Start by creating your first note.
            </p>
            <button className="mt-4 px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 transition">
              Create Note
            </button>
          </div>

          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
            <div className="mt-3 space-y-2">
              <button className="w-full text-left px-3 py-2 rounded-lg border hover:bg-gray-50">
                Edit Profile
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg border hover:bg-gray-50">
                View Archive
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg border hover:bg-gray-50">
                Settings
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}