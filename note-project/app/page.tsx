import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-4xl font-bold">Welcome to Note Project</h1>
     

      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold">Create and store your important notes in one place.</h1>
        <p>Capture your thoughts, organize notes, and access them anywhere.</p>
      </div>

      <div className="flex gap-3">
        <Link
          href="/register"
          className="px-4 py-2 rounded bg-black text-white hover:opacity-90"
        >
          Get Started
        </Link>
        <Link
          href="/login"
          className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
        >
          Login
        </Link>
      </div>
    </main>
  )
}


