
'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AdminUMKM() {
  const [data, setData] = useState<any[]>([])
  const [nama, setNama] = useState('')

  const fetchData = async () => {
    const { data } = await supabase.from('umkm').select('*')
    setData(data || [])
  }

  const add = async () => {
    await supabase.from('umkm').insert([{ nama }])
    setNama('')
    fetchData()
  }

  useEffect(() => { fetchData() }, [])

  return (
    <div style={{ padding: 40 }}>
      <h1>Admin UMKM</h1>
      <input value={nama} onChange={e => setNama(e.target.value)} />
      <button onClick={add}>Tambah</button>

      <ul>
        {data.map(d => <li key={d.id}>{d.nama}</li>)}
      </ul>
    </div>
  )
}
