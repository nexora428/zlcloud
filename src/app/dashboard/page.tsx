import { Suspense } from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { logout, updateProfile } from './actions'

async function DashboardContent() {
  await connection()

  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()
  const claims = data?.claims

  if (error || !claims?.sub) {
    redirect('/login')
  }

  const userId = claims.sub
  const email =
    typeof claims.email === 'string' ? claims.email : 'User'

  const [profileResult, machinesResult, notificationsResult] = await Promise.all([
    supabase
      .from('profiles')
      .select('display_name, avatar_url, created_at')
      .eq('id', userId)
      .maybeSingle(),

    supabase
      .from('machines')
      .select(
        'id, name, provider, region, os_image, cpu_cores, memory_mb, storage_gb, status, expires_at, created_at'
      )
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),

    supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .is('read_at', null),
  ])

  const profile = profileResult.data
  const machines = machinesResult.data ?? []
  const unreadNotifications = notificationsResult.count ?? 0
  const activeMachines = machines.filter(
    (machine) => machine.status === 'running'
  ).length

  const displayName = profile?.display_name || email.split('@')[0]

  return (
    <main className="min-h-screen bg-[#050a09] px-5 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Link href="/" className="text-2xl font-black tracking-tight">
            <span className="text-emerald-400">ZL</span>CLOUD
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/activity"
              className="relative rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-emerald-400/40 hover:text-emerald-300"
            >
              Activity
              {unreadNotifications > 0 && (
                <span className="ml-2 rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-bold text-black">
                  {unreadNotifications > 99 ? '99+' : unreadNotifications}
                </span>
              )}
            </Link>
            <form action={logout}>
              <button className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-red-400/40 hover:text-red-300">
                Sign out
              </button>
            </form>
          </div>
        </header>

        <section className="py-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
            USER WORKSPACE
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Welcome, {displayName}.
          </h1>

          <p className="mt-3 text-gray-400">
            Kelola akun dan cloud instance kamu dari satu tempat.
          </p>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-6">
            <p className="text-sm text-gray-400">Total instances</p>
            <p className="mt-3 text-3xl font-bold">{machines.length}</p>
            <p className="mt-2 text-xs text-gray-500">Terdaftar di akunmu</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-6">
            <p className="text-sm text-gray-400">Running</p>
            <p className="mt-3 text-3xl font-bold text-emerald-400">
              {activeMachines}
            </p>
            <p className="mt-2 text-xs text-gray-500">Instance aktif</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-6">
            <p className="text-sm text-gray-400">Account status</p>
            <p className="mt-3 text-xl font-bold text-emerald-400">
              Authenticated
            </p>
            <p className="mt-2 text-xs text-gray-500">Session terverifikasi</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-6">
            <p className="text-sm text-gray-400">Workspace</p>
            <p className="mt-3 text-xl font-bold">Connected</p>
            <p className="mt-2 text-xs text-gray-500">
              Database terhubung
            </p>
          </div>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Your instances</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Daftar mesin virtual milik akunmu.
                </p>
              </div>

              <Link
                href="/create"
                className="rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-bold text-black transition hover:bg-emerald-300"
              >
                Create instance
              </Link>
            </div>

            {machinesResult.error ? (
              <div className="mt-6 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300">
                Gagal mengambil data instance. Periksa konfigurasi database.
              </div>
            ) : machines.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">
                <p className="font-semibold">No instances yet</p>
                <p className="mt-2 text-sm text-gray-500">
                  Kamu belum memiliki cloud instance.
                </p>
                <Link
                  href="/create"
                  className="mt-5 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  Explore instance creation
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {machines.map((machine) => (
                  <div
                    key={machine.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 p-4"
                  >
                    <div>
                      <p className="font-semibold">{machine.name}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {machine.os_image || 'OS not specified'}
                        {' · '}
                        {machine.region || 'Region not specified'}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {machine.cpu_cores ?? '-'} CPU ·{' '}
                        {machine.memory_mb
                          ? `${machine.memory_mb} MB RAM`
                          : 'RAM not specified'}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize text-gray-300">
                      {machine.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-6">
            <h2 className="text-lg font-semibold">Account details</h2>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-gray-500">Display name</p>
                <p className="mt-1 break-all text-sm font-medium">
                  {displayName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Email address</p>
                <p className="mt-1 break-all text-sm font-medium">{email}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Profile created</p>
                <p className="mt-1 text-sm font-medium">
                  {profile?.created_at
                    ? new Date(profile.created_at).toLocaleDateString('id-ID')
                    : 'Profile unavailable'}
                </p>
              </div>

              {profileResult.error && (
                <p className="text-xs text-red-300">
                  Profile data could not be loaded.
                </p>
              )}
            </div>

            <form action={updateProfile} className="mt-6 border-t border-white/10 pt-5">
              <label htmlFor="display_name" className="text-sm font-medium text-gray-300">
                Change display name
              </label>

              <input
                id="display_name"
                name="display_name"
                type="text"
                required
                minLength={2}
                maxLength={40}
                defaultValue={profile?.display_name ?? ''}
                placeholder="Enter your display name"
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-400/60"
              />

              <button
                type="submit"
                className="mt-3 w-full rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-black transition hover:bg-emerald-300"
              >
                Save changes
              </button>

              <p className="mt-2 text-xs text-gray-500">
                Nama harus terdiri dari 2 sampai 40 karakter.
              </p>
            </form>


          </div>
        </section>

        <footer className="mt-10 border-t border-white/10 py-6 text-center text-xs text-gray-600">
          ZLCLOUD · Cloud workspace platform
        </footer>
      </div>
    </main>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#050a09] text-sm text-gray-400">
          Loading secure workspace...
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  )
}
