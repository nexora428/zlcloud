import Link from 'next/link'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  markAllNotificationsRead,
  markNotificationRead,
} from './actions'

async function ActivityContent() {
  await connection()

  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub

  if (error || typeof userId !== 'string') redirect('/login')

  const { data: notifications, error: notificationsError } = await supabase
    .from('notifications')
    .select('id, event_type, title, message, read_at, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(50)

  const items = notifications ?? []
  const unreadCount = items.filter((item) => !item.read_at).length

  return (
    <main className="min-h-screen bg-[#050a09] px-5 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard"
          className="text-sm text-gray-400 transition hover:text-emerald-400"
        >
          ← Back to dashboard
        </Link>

        <header className="mb-8 mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
              ZLCLOUD WORKSPACE
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Activity Center
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Riwayat aktivitas dan pemberitahuan akunmu.
            </p>
          </div>

          {unreadCount > 0 && (
            <form action={markAllNotificationsRead}>
              <button
                type="submit"
                className="rounded-xl border border-emerald-400/30 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/10"
              >
                Mark all as read
              </button>
            </form>
          )}
        </header>

        <section className="mb-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-5">
            <p className="text-sm text-gray-400">Total notifications</p>
            <p className="mt-2 text-3xl font-bold">{items.length}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0b1412] p-5">
            <p className="text-sm text-gray-400">Unread</p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">
              {unreadCount}
            </p>
          </div>
        </section>

        {notificationsError ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-5 text-sm text-red-300">
            Gagal memuat notifikasi. Coba muat ulang halaman.
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#0b1412] px-6 py-16 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-2xl text-emerald-300">
              ✓
            </div>
            <h2 className="mt-5 text-lg font-semibold">All quiet here</h2>
            <p className="mt-2 text-sm text-gray-500">
              Aktivitas akunmu akan muncul di halaman ini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <article
                key={item.id}
                className={`rounded-2xl border p-5 transition ${
                  item.read_at
                    ? 'border-white/10 bg-[#0b1412]'
                    : 'border-emerald-400/20 bg-emerald-400/[0.045]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                      item.read_at ? 'bg-gray-600' : 'bg-emerald-400'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-semibold">{item.title}</h2>
                      <span className="text-xs text-gray-500">
                        {new Date(item.created_at).toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {item.message}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-gray-500">
                        {item.event_type.replaceAll('_', ' ')}
                      </span>
                      {!item.read_at && (
                        <form action={markNotificationRead}>
                          <input
                            type="hidden"
                            name="notification_id"
                            value={item.id}
                          />
                          <button
                            type="submit"
                            className="text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                          >
                            Mark as read
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-gray-600">
          Menampilkan maksimal 50 aktivitas terbaru.
        </p>
      </div>
    </main>
  )
}

export default function ActivityPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#050a09] text-sm text-gray-400">
          Loading activity center...
        </main>
      }
    >
      <ActivityContent />
    </Suspense>
  )
}
