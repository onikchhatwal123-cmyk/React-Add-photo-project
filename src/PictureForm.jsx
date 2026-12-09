import { useState } from 'react'

function isValidUrl(url) {
  try {
    const pictureUrl = new URL(url)
    return pictureUrl.protocol === 'http:' || pictureUrl.protocol === 'https:'
  } catch {
    return false
  }
}

function PictureForm({ mode, initial, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: initial?.title || '',
    url: initial?.url || initial?.thumbnailUrl || '',
  })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormData(data => ({ ...data, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Please enter a picture title.'
    if (!formData.url.trim()) {
      newErrors.url = 'Please enter a picture URL.'
    } else if (!isValidUrl(formData.url.trim())) {
      newErrors.url = 'Please enter a valid URL starting with http:// or https://.'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({ title: formData.title.trim(), url: formData.url.trim() })
  }

  return (
    <div className="overlay">
      <form className="form" onSubmit={handleSubmit} noValidate>
        <button type="button" className="close" onClick={onCancel}>×</button>
        <h2>{mode === 'edit' ? 'Edit Picture' : 'Add Picture'}</h2>

        <label htmlFor="picture-title">Picture Title</label>
        <input
          id="picture-title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter picture title"
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && <span className="field-error">{errors.title}</span>}

        <label htmlFor="picture-url">Picture URL</label>
        <input
          id="picture-url"
          name="url"
          value={formData.url}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          aria-invalid={Boolean(errors.url)}
        />
        {errors.url && <span className="field-error">{errors.url}</span>}

        <div className="form-buttons">
          <button type="button" className="cancel" onClick={onCancel}>Cancel</button>
          <button type="submit" className="button">{mode === 'edit' ? 'Save Changes' : 'Add Picture'}</button>
        </div>
      </form>
    </div>
  )
}

export default PictureForm
