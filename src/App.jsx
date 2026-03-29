import { useState } from "react";
import gardens from "./gardens";
import ImageCard from "./ImageCard";
import ImageModal from "./ImageModal";

export default function App() {
  const [selectedGarden, setSelectedGarden] = useState(null);

  return (
    <>
      <header className="site-header">
        <h1 className="site-title">Flower Garden🌸</h1>

        <h2 className="site-subtitle-main">Image Gallery</h2>

        <p className="site-subtitle">
          A journey through the world's most breathtaking flower gardens
        </p>
      </header>

      <main className="main-content">
        <div className="gallery-grid">
          {gardens.map((garden, i) => (
            <ImageCard
              key={garden.id}
              garden={garden}
              index={i + 1}
              onClick={setSelectedGarden}
            />
          ))}
        </div>
      </main>

      <footer className="site-footer">
        <p>&copy; 2026. Built with ❤️</p>
      </footer>

      <ImageModal
        garden={selectedGarden}
        onClose={() => setSelectedGarden(null)}
      />
    </>
  );
}
