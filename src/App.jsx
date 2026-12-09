import { useEffect, useState } from 'react'
import PictureCard from './PictureCard'
import PictureForm from './PictureForm'

const STORAGE_KEY = 'picture-gallery.v2'

function getSavedPictures() {
  try {
    const savedPictures = localStorage.getItem(STORAGE_KEY)
    if (savedPictures === null) return null
    const parsedPictures = JSON.parse(savedPictures)
    return Array.isArray(parsedPictures) ? parsedPictures : null
  } catch {
    return null
  }
}

function App() {
  const [pictures, setPictures] = useState(getSavedPictures)
  const [loading, setLoading] = useState(pictures === null)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editPicture, setEditPicture] = useState(null)
  const [message, setMessage] = useState('')
  // Get pictures from the API if there is no saved gallery.
  useEffect(() => {
    if (pictures !== null) return

    async function getPictures() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/photos')
        if (!response.ok) throw new Error('Could not get pictures')
        const data = await response.json()
        setPictures(data.slice(0, 6))
      } catch {
        setError('Pictures could not load. Please check your internet and refresh the page.')
      } finally {
        setLoading(false)
      }
    }

    getPictures()
  }, [pictures])

  useEffect(() => {
    if (pictures !== null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pictures))
    }
  }, [pictures])

  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(() => setMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [message])

  function addPicture(data) {
    const newPicture = { ...data, id: Date.now(), thumbnailUrl: data.url }
    setPictures(oldPictures => [newPicture, ...(oldPictures || [])])
    setError('')
    setShowForm(false)
    setMessage('Picture added successfully!')
  }

  function updatePicture(data) {
    setPictures(oldPictures => oldPictures.map(picture =>
      picture.id === editPicture.id
        ? { ...picture, title: data.title, url: data.url, thumbnailUrl: data.url }
        : picture
    ))
    setEditPicture(null)
    setShowForm(false)
    setMessage('Picture updated successfully!')
  }

  function deletePicture(picture) {
    const shouldDelete = window.confirm('Are you sure you want to delete this picture?')
    if (!shouldDelete) return
    setPictures(oldPictures => oldPictures.filter(item => item.id !== picture.id))
    setMessage('Picture deleted successfully!')
  }

  function closeForm() {
    setShowForm(false)
    setEditPicture(null)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Picture Gallery</h1>
        <button className="button" onClick={() => setShowForm(true)} disabled={loading}>Add Picture</button>
      </header>

      {message && <p className="message" role="status">{message}</p>}
      {loading && <p className="info">Loading pictures...</p>}
      {error && <p className="info error">{error}</p>}
      {!loading && !error && pictures?.length === 0 && <p className="info">No pictures in the gallery. Click Add Picture to add one.</p>}

      {!loading && !error && pictures?.length > 0 && (
        <div className="grid">
          {pictures.map(picture => (
            <PictureCard
              key={picture.id}
              picture={picture}
              onEdit={() => setEditPicture(picture)}
              onDelete={() => deletePicture(picture)}
            />
          ))}
        </div>
      )}

      <p className="info">This react project is made by Onik Chhatwal</p>

      {(showForm || editPicture) && (
        <PictureForm
          mode={editPicture ? 'edit' : 'add'}
          initial={editPicture}
          onSubmit={editPicture ? updatePicture : addPicture}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default App
