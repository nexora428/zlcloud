'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function updateSettingsProfile(formData: FormData) {
  const supabase = await createClient()

  const { data, error: authError } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub

  if (authError || typeof userId !== 'string') {
    redirect('/login')
  }

  const displayName = String(formData.get('display_name') ?? '').trim()

  if (displayName.length < 2 || displayName.length > 40) {
    redirect('/settings?error=invalid_name')
  }

  const { data: updated, error } = await supabase
    .from('profiles')
    .update({ display_name: displayName })
    .eq('id', userId)
    .select('id')
    .maybeSingle()

  if (error || !updated) {
    redirect('/settings?error=save_failed')
  }

  await supabase.from('notifications').insert({
    user_id: userId,
    event_type: 'profile_updated',
    title: 'Profil diperbarui',
    message: 'Nama tampilan akun ZLCLOUD berhasil diperbarui.',
  })

  revalidatePath('/settings')
  revalidatePath('/dashboard')
  redirect('/settings?saved=1')
}
