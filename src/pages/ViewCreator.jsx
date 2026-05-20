import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../client'

export default function ViewCreator() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single()

      if (error || !data) {
        setNotFound(true)
      } else {
        setCreator(data)
      }
      setLoading(false)
    }
    fetchCreator()
  }, [id])

  if (loading) return <p aria-busy="true">Loading…</p>

  if (notFound) {
    return (
      <>
        <h1>Creator not found</h1>
        <Link to="/">← Back to all creators</Link>
      </>
    )
  }

  const { name, description, url, imageURL } = creator

  return (
    <article>
      {imageURL && (
        <img
          src={imageURL}
          alt={name}
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }}
        />
      )}
      <hgroup>
        <h1>{name}</h1>
        {url && (
          <p>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url}
            </a>
          </p>
        )}
      </hgroup>
      <p>{description}</p>
      <footer style={{ display: 'flex', gap: '1rem' }}>
        <button onClick={() => navigate(`/edit/${id}`)}>Edit</button>
        <Link to="/" role="button" className="secondary">← Back to all</Link>
      </footer>
    </article>
  )
}
