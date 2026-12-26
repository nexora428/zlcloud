'use client'

import Image from 'next/image'
import { useState, type ChangeEvent } from 'react'
import { createClient } from '@/lib/supabase/client'

type AvatarUploadProps = {
  initialUrl: string | null
  initialPath: string | null
  fallbackLabel: string
}

export default function AvatarUpload({
  initialUrl,
  initialPath,
  fallbackLabel,
}: AvatarUploadProps) {
  const [avatarUrl, setAvatarUrl] = useState(initialUrl)
  const [avatarPath, setAvatarPath] = useState(initialPath)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const supabase = createClient()

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    setMessage('')
    setError('')

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!allowedTypes.includes(file.type)) {
      setError('Format foto harus JPG, PNG, atau WebP.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Ukuran foto maksimal 2 MB.')
      return
    }

    setLoading(true)

    try {
      const { data: { user }, error: authError } =
        await supabase.auth.getUser()

      if (authError || !user) {
        throw new Error('Sesi login tidak ditemukan. Silakan login kembali.')
      }

      const path = `${user.id}/avatar`

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(path, file, {
          upsert: true,
          contentType: file.type,
          cacheControl: '3600',
        })

      if (uploadError) throw uploadError

      const { error: profileError } = await supabase
        .from('profiles')
        .update({ avatar_url: path })
        .eq('id', user.id)

      if (profileError) throw profileError

      const { data: signedData, error: signedError } =
        await supabase.storage
          .from('avatars')
          .createSignedUrl(path, 3600)

      if (signedError) throw signedError

      setAvatarPath(path)
      setAvatarUrl(signedData.signedUrl)
      setMessage('Foto profil berhasil diperbarui.')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal mengunggah foto profil.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleRemove() {
    if (!avatarPath) return

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const { data: { user }, error: authError } =
        await supabase.auth.getUser()

      if (authError || !user || !avatarPath.startsWith(`${user.id}/`)) {
        throw new Error('Tidak dapat memverifikasi kepemilikan foto.')
      }

      const { error: profileError } = await supabase
        .from('profiles')
        .update({ avatar_url: null })
        .eq('id', user.id)

      if (profileError) throw profileError

      const { error: removeError } = await supabase.storage
        .from('avatars')
        .remove([avatarPath])

      if (removeError) {
        setError('Foto dilepas dari profil, tetapi file lama gagal dihapus.')
      } else {
        setMessage('Foto profil berhasil dihapus.')
      }

      setAvatarPath(null)
      setAvatarUrl(null)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal menghapus foto profil.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mb-7 flex flex-col gap-4 rounded-xl border border-white/5 bg-black/20 p-4 sm:flex-row sm:items-center">
      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 text-2xl font-bold text-emerald-300">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt="Foto profil"
            width={80}
            height={80}
            unoptimized
            className="h-full w-full object-cover"
          />
        ) : (
          fallbackLabel.slice(0, 2).toUpperCase()
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-semibold">Profile picture</p>
        <p className="mt-1 text-xs text-gray-500">
          JPG, PNG, atau WebP. Maksimal 2 MB.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <label className={`cursor-pointer rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-black transition hover:bg-emerald-300 ${loading ? 'pointer-events-none opacity-50' : ''}`}>
            {loading ? 'Memproses...' : 'Upload photo'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleUpload}
              disabled={loading}
              className="sr-only"
            />
          </label>

          {avatarPath && (
            <button
              type="button"
              onClick={handleRemove}
              disabled={loading}
              className="rounded-lg border border-red-500/20 px-4 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
            >
              Remove photo
            </button>
          )}
        </div>
      </div>

      {message && (
        <p role="status" className="text-xs text-emerald-300">
          {message}
        </p>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}
