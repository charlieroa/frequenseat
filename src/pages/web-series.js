import { useState, useEffect } from "react";
import Navbar from "@/containers/Navbar";
import Head from "next/head";

// La data de los episodios se mantiene para la sección "More"
const episodes = {
  "Marco 8": {
    thumbnail: "https://img.youtube.com/vi/rw4i32HPYkw/hqdefault.jpg",
    description: `An intimate conversation between Colombian musician & composer Junior Zamora and Arturo Nuñez, co-founder of Dennis Hiffman.

In this first episode, we sit down with them to explore music, community, identity, and purpose. Through shared memories, rhythms, and quiet moments, we discover that music is more than sound.`,
    credits: [
      "Creative Commons license (BY-NC-ND)",
      "Archival video from U.S. National Archives, Library of Congress",
      "Licensed stock music (FreeBeats.io, Epidemic Sound)",
      "Authorized third-party content",
    ],
  },
  "Marco 5": {
    thumbnail: "https://img.youtube.com/vi/nA0KvWrTj4o/hqdefault.jpg",
  },
  "Marco 6": {
    thumbnail: "https://img.youtube.com/vi/rw4i32HPYkw/hqdefault.jpg",
  },
};

// Se extrae la data principal para la página
const currentEpisode = episodes["Marco 8"];

export default function WebSeriesPage() {
  const [isCreditsOpen, setIsCreditsOpen] = useState(true);
  const [copyStatus, setCopyStatus] = useState("Link"); // Estado para el texto del botón de copiar

  // Función para copiar el enlace al portapapeles
  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopyStatus("Copiado!");
      setTimeout(() => setCopyStatus("Link"), 2000); // Vuelve a "Link" después de 2 segundos
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      alert("No se pudo copiar el enlace.");
    });
  };

  // Función para abrir el diálogo de compartir nativo
  const handleShare = async () => {
    const shareData = {
      title: 'The Web Series | Frequent Seat',
      text: 'Mira este episodio de la serie web: From Harlem to Vallado.',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        alert("La función de compartir no es compatible con tu navegador.");
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <>
      <Head>
        <title>The Web Series | Frequent Seat</title>
        <meta name="description" content="Discover our exclusive web series" />
      </Head>

      <Navbar />

      <main style={{ padding: "2rem", maxWidth: "960px", margin: "auto" }}>
        {/* ... Título y video principal se mantienen igual ... */}
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1.5rem" , marginTop: "3.5rem" }}>
          S1 - E1 From Harlem to Vallado
        </h1>

        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginBottom: "2rem" }}>
          <iframe
            src="https://www.youtube.com/embed/flhwvqTXfk4"
            title="Main Episode Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0, borderRadius: "10px" }}
          ></iframe>
        </div>

        <p style={{ lineHeight: "1.6", marginTop: "1.5rem", whiteSpace: "pre-line" }}>
          {currentEpisode.description}
        </p>

        <h3 style={{ marginTop: "2rem", fontWeight: "bold" }}>Behind The Scenes</h3>

        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginTop: "1rem" }}>
          <iframe
            src="https://www.youtube.com/embed/rw4i32HPYkw"
            title="Secondary Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0, borderRadius: "10px" }}
          ></iframe>
        </div>

        <hr style={{ margin: "2rem 0" }} />

        {/* --- Sección de Compartir (AHORA FUNCIONAL) --- */}
        <div
          style={{
            backgroundColor: "#f9f9f9",
            padding: "1rem 1.5rem",
            borderRadius: "8px",
            marginBottom: "1rem",
          }}
        >
          <p style={{ margin: 0, fontWeight: "bold" }}>
            Share:
            <button onClick={handleCopyLink} style={buttonLinkStyle}>
              {copyStatus}
            </button>
            -
            <button onClick={handleShare} style={buttonLinkStyle}>
              Social
            </button>
          </p>
        </div>
        
        {/* --- Acordeón de Créditos (sin cambios en su lógica) --- */}
        <div style={{ backgroundColor: "#f9f9f9", borderRadius: "8px", marginBottom: "2rem", overflow: "hidden" }}>
          <div
            onClick={() => setIsCreditsOpen(!isCreditsOpen)}
            style={{ padding: "1rem 1.5rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <h4 style={{ margin: 0 }}>CREDITS & LICENSES</h4>
            <span style={{ transform: isCreditsOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▶</span>
          </div>

          {isCreditsOpen && (
            <div style={{ padding: "0 1.5rem 1.5rem" }}>
              <ul>
                {currentEpisode.credits.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* --- Sección "More" (sin cambios) --- */}
        <h3>More</h3>
        <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
          {Object.entries(episodes).map(([marcoKey, marcoData]) => (
            <div
              key={marcoKey}
              style={{
                flex: "1 1 calc(33.333% - 1rem)",
                cursor: "pointer",
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                overflow: "hidden",
                transition: "transform 0.2s ease",
                minWidth: "250px",
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img src={marcoData.thumbnail} alt={marcoKey} style={{ width: "100%", display: "block" }} />
              <div style={{ padding: "1rem" }}>
                <p style={{ fontSize: "1rem", fontWeight: "bold", margin: 0 }}>{marcoKey}</p>
                <p style={{ margin: "0.25rem 0 0", color: "#555" }}>From Harlem to Vallado</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

// Estilo para que los botones parezcan enlaces
const buttonLinkStyle = {
  background: 'none',
  border: 'none',
  color: '#0070f3',
  textDecoration: 'underline',
  cursor: 'pointer',
  font: 'inherit',
  padding: '0 0.25rem',
};