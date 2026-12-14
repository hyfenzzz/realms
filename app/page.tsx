'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'

export default function Home() {
  const [status, setStatus] = useState('Checking...')

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getSession().then(({ error }) => {
      setStatus(error ? 'Error: ' + error.message : 'Connected to Supabase!')
    })
  }, [])
  
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Writers' Rooms</h1>
      <p>{status}</p>
    </main>
  )
}