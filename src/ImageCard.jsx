export default function ImageCard({ garden, onClick, index }) {
  return (
    <div className="card" data-ocid={`gallery.item.${index}`}>
      <button
        type="button"
        className="card-image-btn"
        onClick={() => onClick(garden)}
        aria-label={`View ${garden.title}`}
      >
        <img
          src={garden.image}   
          alt={garden.title}
          className="card-image"
          loading="lazy"
        />
      </button>

      <div className="card-body">
        <h3 className="card-title">{garden.title}</h3>
        <p className="card-location">📍 {garden.location}</p>
        <p className="card-description">{garden.description}</p>

        <div className="card-tags">
          {garden.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="card-btn"
          data-ocid={`gallery.button.${index}`}
          onClick={() => onClick(garden)}   
        >
          View Garden
        </button>
      </div>
    </div>
  );
}
