import { config } from '../config'

export default function Gallery() {
  return (
    <>
      <h2 className="script">{config.photosTitle}</h2>
      <p className="sub">{config.photosSub}</p>
      <div className="polaroids">
        {config.photos.map((p, i) => (
          <figure key={i} className="polaroid" style={{ '--tilt': `${(i % 2 ? 1 : -1) * (1.5 + (i % 3))}deg` }}>
            <img src={p.src} alt={p.caption || 'us'} loading="lazy" />
            {p.caption && <figcaption className="script">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </>
  )
}
