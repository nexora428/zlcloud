'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()

  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/confirm`,
          },
        })

        if (error) throw error

        if (data.session) {
          await supabase.from('notifications').insert({
            user_id: data.session.user.id,
            event_type: 'login',
            title: 'Login berhasil',
            message: 'Akun ZLCLOUD berhasil dibuat dan sesi login dimulai.',
          })
          router.replace('/dashboard')
          router.refresh()
          return
        }

        setMessage('Pendaftaran berhasil. Periksa email untuk mengonfirmasi akunmu.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })

        if (error) throw error

        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          await supabase.from('notifications').insert({
            user_id: user.id,
            event_type: 'login',
            title: 'Login berhasil',
            message: 'Kamu berhasil masuk ke akun ZLCLOUD.',
          })
        }

        router.replace('/dashboard')
        router.refresh()
        return
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050a09] px-5 py-12 text-white">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative w-full max-w-md">
        <Link href="/" className="mb-10 flex items-center justify-center gap-2 text-2xl font-black tracking-tight">
          <span className="text-emerald-400">ZL</span>CLOUD
        </Link>

        <section className="rounded-3xl border border-white/10 bg-[#0b1412]/90 p-7 shadow-2xl shadow-black/40 sm:p-9">
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
              ZLCLOUD ACCOUNT
            </p>
            <h1 className="text-3xl font-bold tracking-tight">
              {mode === 'login' ? 'Welcome back.' : 'Create account.'}
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              {mode === 'login'
                ? 'Masuk untuk mengakses workspace kamu.'
                : 'Buat akun untuk memulai perjalanan cloud-mu.'}
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-black/20 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError('')
                setMessage('')
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === 'login' ? 'bg-emerald-400 text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register')
                setError('')
                setMessage('')
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === 'register' ? 'bg-emerald-400 text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-600 focus:border-emerald-400"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-300">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-600 focus:border-emerald-400"
              />
            </div>

            {error && (
              <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
                {error}
              </div>
            )}

            {message && (
              <div role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-300">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-400 py-3.5 font-bold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Sign in to ZLCLOUD'
                  : 'Create your account'}
            </button>
          </form>

          <p className="mt-7 text-center text-xs leading-6 text-gray-500">
            Dengan melanjutkan, kamu menyetujui kebijakan penggunaan ZLCLOUD.
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-gray-600">
          <Link href="/" className="transition hover:text-emerald-400">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </main>
  )
}
