import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const INITIAL = { name: '', url: '', description: '', imageURL: '' }

export default function AddCreator() {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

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
    const { error } = await supabase.from('creators').insert([payload])
    if (error) {
      console.error(error)
      setSubmitting(false)
      return
    }
    navigate('/')
  }

  return (
    <>
      <h1>Add Creator</h1>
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

        <button type="submit" aria-busy={submitting}>
          {submitting ? 'Saving…' : 'Add Creator'}
        </button>
      </form>
    </>
  )
}
