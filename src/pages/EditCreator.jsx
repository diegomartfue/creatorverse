import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../client'

const INITIAL = { name: '', url: '', description: '', imageURL: '' }

export default function EditCreator() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single()

      if (data && !error) {
        setForm({
          name: data.name ?? '',
          url: data.url ?? '',
          description: data.description ?? '',
          imageURL: data.imageURL ?? '',
        })
      }
      setLoading(false)
    }
    fetchCreator()
  }, [id])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.url.trim()) next.url = 'URL is required'
    if (!form.description.trim()) next.description = 'Description is required'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length > 0) { setErrors(next); return }

    setSubmitting(true)
    const payload = {
      name: form.name.trim(),
      url: form.url.trim(),
      description: form.description.trim(),
      imageURL: form.imageURL.trim() || null,
    }
    const { error } = await supabase.from('creators').update(payload).eq('id', id)
    if (error) {
      console.error(error)
      setSubmitting(false)
      return
    }
    navigate(`/creator/${id}`)
  }

  async function handleDelete() {
    if (!window.confirm('Delete this creator? This cannot be undone.')) return
    setDeleting(true)
    const { error } = await supabase.from('creators').delete().eq('id', id)
    if (error) {
      console.error(error)
      setDeleting(false)
      return
    }
    navigate('/')
  }

  if (loading) return <p aria-busy="true">Loading…</p>

  return (
    <>
      <h1>Edit Creator</h1>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name *
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Jane Doe"
            aria-invalid={errors.name ? 'true' : undefined}
          />
          {errors.name && <small>{errors.name}</small>}
        </label>

        <label>
          URL *
          <input
            name="url"
            type="url"
            value={form.url}
            onChange={handleChange}
            placeholder="https://example.com"
            aria-invalid={errors.url ? 'true' : undefined}
          />
          {errors.url && <small>{errors.url}</small>}
        </label>

        <label>
          Description *
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="What do they create?"
            rows={4}
            aria-invalid={errors.description ? 'true' : undefined}
          />
          {errors.description && <small>{errors.description}</small>}
        </label>

        <label>
          Image URL <small style={{ fontWeight: 'normal' }}>(optional)</small>
          <input
            name="imageURL"
            type="url"
            value={form.imageURL}
            onChange={handleChange}
            placeholder="https://example.com/photo.jpg"
          />
        </label>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button type="submit" aria-busy={submitting}>
            {submitting ? 'Saving…' : 'Save Changes'}
          </button>
          <button
            type="button"
            className="secondary"
            style={{ '--pico-color': 'var(--pico-del-color, #c0392b)', '--pico-border-color': 'var(--pico-del-color, #c0392b)' }}
            onClick={handleDelete}
            aria-busy={deleting}
          >
            {deleting ? 'Deleting…' : 'Delete Creator'}
          </button>
        </div>
      </form>
    </>
  )
}
