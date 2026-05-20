import { Link } from 'react-router-dom'

function getInitial(name) {
  return name?.trim()[0]?.toUpperCase() ?? '?'
}

export default function CreatorCard({ creator }) {
  const { id, name, description, url, imageURL } = creator

  return (
    <article className="creator-card">
      {imageURL
        ? <img className="card-img" src={imageURL} alt={name} />
        : <div className="card-img-placeholder" aria-hidden="true">{getInitial(name)}</div>
      }
      <hgroup style={{ margin: '0.75rem 0 0.25rem' }}>
        <h3 style={{ margin: 0 }}>{name}</h3>
        {url && (
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.85rem' }}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url.replace(/^https?:\/\//, '')}
            </a>
          </p>
        )}
      </hgroup>
      {description && <p className="card-description">{description}</p>}
      <footer>
        <Link to={`/creator/${id}`} role="button">View</Link>
      </footer>
    </article>
  )
}
