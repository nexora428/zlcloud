'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function logout() {
  const supabase = await createClient()

  await supabase.auth.signOut({ scope: 'local' })

  redirect('/login')
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()

  const { data, error: authError } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub

  if (authError || typeof userId !== 'string') {
    redirect('/login')
  }

  const displayName = String(formData.get('display_name') ?? '').trim()

  if (displayName.length < 2 || displayName.length > 40) {
    redirect('/dashboard?profile_error=invalid_name')
  }

  const { data: updatedProfile, error } = await supabase
    .from('profiles')
    .update({ display_name: displayName })
    .eq('id', userId)
    .select('id')
    .maybeSingle()

  if (error || !updatedProfile) {
    redirect('/dashboard?profile_error=save_failed')
  }

  revalidatePath('/dashboard')
  redirect('/dashboard?profile=updated')
}
