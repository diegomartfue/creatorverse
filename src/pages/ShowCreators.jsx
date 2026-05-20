import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import CreatorCard from '../components/CreatorCard'

export default function ShowCreators() {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCreators() {
      const { data } = await supabase.from('creators').select('*')
      setCreators(data ?? [])
      setLoading(false)
    }
    fetchCreators()
  }, [])

  if (loading) return <p aria-busy="true">Loading creators…</p>

  if (creators.length === 0) {
    return (
      <p style={{ textAlign: 'center', marginTop: '4rem' }}>
        No creators yet — <Link to="/new">add one!</Link>
      </p>
    )
  }

  return (
    <div className="creator-grid">
      {creators.map(creator => (
        <CreatorCard key={creator.id} creator={creator} />
      ))}
    </div>
  )
}
