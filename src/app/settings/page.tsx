import Link from 'next/link'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import SecurityForm from './security-form'
import AvatarUpload from './avatar-upload'
import { updateSettingsProfile } from './actions'

type SettingsPageProps = {
  searchParams: Promise<{
    saved?: string
    error?: string
  }>
}

async function SettingsContent({ searchParams }: SettingsPageProps) {
  await connection()

  const params = await searchParams
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, avatar_url')
    .eq('id', user.id)
    .maybeSingle()

  const avatarPath =
    profile?.avatar_url?.startsWith(`${user.id}/`)
      ? profile.avatar_url
      : null

  let avatarUrl: string | null = null

  if (avatarPath) {
    const { data } = await supabase.storage
      .from('avatars')
      .createSignedUrl(avatarPath, 3600)

    avatarUrl = data?.signedUrl ?? null
  }

  const emailVerified = Boolean(user.email_confirmed_at)

  return (
    <main className="min-h-screen bg-[#050a09] px-5 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <Link href="/dashboard" className="text-sm text-gray-400 transition hover:text-emerald-400">
          ← Back to dashboard
        </Link>

        <header className="mb-10 mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
            ZLCLOUD ACCOUNT
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Account Settings
          </h1>
          <p className="mt-3 text-sm text-gray-400">
            Kelola informasi profil dan keamanan akunmu.
          </p>
        </header>

        <div className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-[#0b1412] p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold">Personal information</h2>
              <p className="mt-1 text-sm text-gray-400">
                Informasi dasar akun ZLCLOUD kamu.
              </p>
            </div>

            <AvatarUpload
              initialUrl={avatarUrl}
              initialPath={avatarPath}
              fallbackLabel={profile?.display_name || user.email || 'ZL'}
            />

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/5 bg-black/20 p-4">
                <p className="text-xs text-gray-500">Email address</p>
                <p className="mt-2 break-all text-sm font-medium">{user.email}</p>
              </div>

              <div className="rounded-xl border border-white/5 bg-black/20 p-4">
                <p className="text-xs text-gray-500">Email verification</p>
                <p className={`mt-2 text-sm font-semibold ${emailVerified ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {emailVerified ? 'Verified' : 'Not verified'}
                </p>
              </div>
            </div>

            <form action={updateSettingsProfile} className="space-y-4">
              <div>
                <label htmlFor="display_name" className="mb-2 block text-sm text-gray-300">
                  Display name
                </label>
                <input
                  id="display_name"
                  name="display_name"
                  type="text"
                  minLength={2}
                  maxLength={40}
                  required
                  defaultValue={profile?.display_name ?? ''}
                  placeholder="Masukkan nama tampilan"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition focus:border-emerald-400"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Nama harus terdiri dari 2 sampai 40 karakter.
                </p>
              </div>

              {params.saved === '1' && (
                <p role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-300">
                  Profil berhasil diperbarui.
                </p>
              )}

              {params.error && (
                <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
                  {params.error === 'invalid_name'
                    ? 'Nama harus terdiri dari 2 sampai 40 karakter.'
                    : 'Gagal menyimpan profil. Silakan coba lagi.'}
                </p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-300"
              >
                Save changes
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0b1412] p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold">Security</h2>
              <p className="mt-1 text-sm text-gray-400">
                Perbarui password untuk menjaga keamanan akun.
              </p>
            </div>

            <SecurityForm />
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0b1412] p-6 sm:p-8">
            <h2 className="text-lg font-bold">Account ID</h2>
            <p className="mt-2 break-all font-mono text-xs text-gray-500">
              {user.id}
            </p>
          </section>
        </div>

        <footer className="mt-10 text-center text-xs text-gray-600">
          ZLCLOUD Account Management
        </footer>
      </div>
    </main>
  )
}

export default function SettingsPage({ searchParams }: SettingsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#050a09] text-sm text-gray-400">
          Loading account settings...
        </main>
      }
    >
      <SettingsContent searchParams={searchParams} />
    </Suspense>
  )
}
