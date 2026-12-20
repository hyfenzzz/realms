import { createClient } from '@/utils/supabase/client'

export async function ensureUser() {
  const supabase = createClient()

  const { data: { session } } = await supabase.auth.getSession()
  let user = session?.user

  if (!user) {
    const { data, error } = await supabase.auth.signInAnonymously()
    if (error) throw error
    user = data.user!
  }

  // Create a profile if one doesn't exist yet (does nothing if it does)
  const username = 'Anon' + Math.floor(1000 + Math.random() * 9000)
  const { error: profileError } = await supabase
    .from('profiles')
    .upsert({ id: user.id, username }, { onConflict: 'id', ignoreDuplicates: true })
  if (profileError) throw profileError

  return user
}