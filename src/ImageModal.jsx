import { useEffect } from "react";

export default function ImageModal({ garden, onClose }) {
  useEffect(() => {
    if (!garden) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [garden, onClose]);

  if (!garden) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="modal-close"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Image */}
        <div className="modal-image-wrap">
          <img
            src={garden.image}   
            alt={garden.title}
            className="modal-image"
          />
        </div>

        {/* Content */}
        <div className="modal-content">
          <h2 className="modal-title">{garden.title}</h2>

          <p className="modal-location">📍 {garden.location}</p>

          {/* Region */}
          <p className="modal-region">{garden.region}</p>

          <p className="modal-description">
            {garden.description}
          </p>

          {/* Tags */}
          <div className="modal-tags">
            {garden.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
