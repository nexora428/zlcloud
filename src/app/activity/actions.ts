'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function markNotificationRead(formData: FormData) {
  const supabase = await createClient()
  const { data, error: authError } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub
  const notificationId = String(formData.get('notification_id') ?? '')

  if (authError || typeof userId !== 'string') redirect('/login')
  if (!notificationId) redirect('/activity')

  await supabase
    .from('notifications')
    .update({ read_at: new Date().toISOString() })
    .eq('id', notificationId)
    .eq('user_id', userId)
    .is('read_at', null)

  revalidatePath('/activity')
  revalidatePath('/dashboard')
  redirect('/activity')
}

export async function markAllNotificationsRead() {
  const supabase = await createClient()
  const { data, error: authError } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub

  if (authError || typeof userId !== 'string') redirect('/login')

  await supabase
    .from('notifications')
    .update({ read_at: new Date().toISOString() })
    .eq('user_id', userId)
    .is('read_at', null)

  revalidatePath('/activity')
  revalidatePath('/dashboard')
  redirect('/activity')
}
