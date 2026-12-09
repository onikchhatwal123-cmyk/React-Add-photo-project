const FALLBACK_IMAGE = 'https://placehold.co/600x400?text=Image+not+available'

function PictureCard({ picture, onEdit, onDelete }) {
  return (
    <div className="card">
      <img
        src={picture.url || picture.thumbnailUrl || FALLBACK_IMAGE}
        alt={picture.title}
        loading="lazy"
        onError={event => {
          event.currentTarget.onerror = null
          event.currentTarget.src = FALLBACK_IMAGE
        }}
      />
      <div className="card-content">
        <h3>{picture.title}</h3>
        <div className="card-buttons">
          <button className="button" onClick={onEdit}>Edit</button>
          <button className="button delete" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default PictureCard
