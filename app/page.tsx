
'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    supabase.from('umkm').select('*').then(res => {
      setData(res.data || [])
    })
  }, [])

  return (
    <main style={{ padding: 40 }}>
      <h1>Daftar UMKM</h1>
      <ul>
        {data.map(d => <li key={d.id}>{d.nama}</li>)}
      </ul>
    </main>
  )
}
