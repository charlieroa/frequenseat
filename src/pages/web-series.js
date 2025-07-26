import { useState } from "react";
import Navbar from "@/containers/Navbar";
import Head from "next/head";

// La data de los episodios se mantiene para la sección "More"
const episodes = {
  "Marco 8": {
    previewVideo: "https://www.youtube.com/embed/rw4i32HPYkw",
    fullVideo: "https://www.youtube.com/embed/nA0KvWrTj4o",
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
    previewVideo: "https://www.youtube.com/embed/nA0KvWrTj4o",
    fullVideo: "https://www.youtube.com/embed/rw4i32HPYkw",
    thumbnail: "https://img.youtube.com/vi/nA0KvWrTj4o/hqdefault.jpg",
    description: `En este episodio intercambiamos experiencias sobre comunidad y propósito a través de la música. Una conversación con nuevas perspectivas desde Harlem hasta Cali.`,
    credits: [
      "Música licenciada por Epidemic Sound",
      "Videos de archivo: Biblioteca del Congreso de EE.UU.",
      "Contenido autorizado por terceros",
    ],
  },
  "Marco 6": {
    previewVideo: "https://www.youtube.com/embed/rw4i32HPYkw",
    fullVideo: "https://www.youtube.com/embed/rw4i32HPYkw",
    thumbnail: "https://img.youtube.com/vi/rw4i32HPYkw/hqdefault.jpg",
    description: `Otro ángulo íntimo sobre la conexión musical entre culturas. Este episodio une la narrativa visual con una banda sonora original impactante.`,
    credits: [
      "Creative Commons (BY-SA)",
      "Colaboración con artistas independientes",
    ],
  },
};

// Se extrae la data principal para la página
const currentEpisode = episodes["Marco 8"];

export default function WebSeriesPage() {
  const [isCreditsOpen, setIsCreditsOpen] = useState(true);

  return (
    <>
      <Head>
        <title>The Web Series | Frequent Seat</title>
        <meta name="description" content="Discover our exclusive web series" />
      </Head>

      <Navbar />

      <main style={{ padding: "2rem", maxWidth: "960px", margin: "auto" }}>
        {/* 🏷️ Título principal */}
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1.5rem" , marginTop: "3.5rem" }}>
          S1 - E1 From Harlem to Vallado
        </h1>

        {/* 🎬 Video Principal (arriba) */}
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginBottom: "2rem" }}>
          <iframe
            src="https://www.youtube.com/embed/nA0KvWrTj4o"
            title="Main Episode Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: 0,
              borderRadius: "10px",
            }}
          ></iframe>
        </div>

        {/* 📝 Descripción */}
        <p style={{ lineHeight: "1.6", marginTop: "1.5rem", whiteSpace: "pre-line" }}>
          {currentEpisode.description}
        </p>

        <h3 style={{ marginTop: "2rem", fontWeight: "bold" }}>Behind The Scenes</h3>

        {/* 🎥 Segundo Video (abajo) */}
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginTop: "1rem" }}>
          <iframe
            src="https://www.youtube.com/embed/rw4i32HPYkw"
            title="Secondary Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: 0,
              borderRadius: "10px",
            }}
          ></iframe>
        </div>

        <hr style={{ margin: "2rem 0" }} />

        {/* 🔗 Sección de Compartir */}
        <div
          style={{
            backgroundColor: "#f9f9f9",
            padding: "1rem 1.5rem",
            borderRadius: "8px",
            marginBottom: "1rem",
          }}
        >
          <p style={{ margin: 0, fontWeight: "bold" }}>
            Share: <a href="#" style={{textDecoration: "underline", fontWeight: "normal"}}>Link</a> - <a href="#" style={{textDecoration: "underline", fontWeight: "normal"}}>Social</a>
          </p>
        </div>
        
        {/* 📃 Acordeón de Créditos */}
        <div
          style={{
            backgroundColor: "#f9f9f9",
            borderRadius: "8px",
            marginBottom: "2rem",
            overflow: "hidden",
          }}
        >
          <div
            onClick={() => setIsCreditsOpen(!isCreditsOpen)}
            style={{
              padding: "1rem 1.5rem",
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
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


        {/* 🎞️ Más episodios en fila (3 columnas) */}
        <h3>More</h3>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginTop: "1.5rem",
            flexWrap: "wrap",
          }}
        >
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
              // onClick ha sido removido ya que no hay estado que cambiar
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img
                src={marcoData.thumbnail}
                alt={marcoKey}
                style={{ width: "100%", display: "block" }}
              />
              <div style={{ padding: "1rem" }}>
                <p style={{ fontSize: "1rem", fontWeight: "bold", margin: 0 }}>
                  {marcoKey}
                </p>
                <p style={{ margin: "0.25rem 0 0", color: "#555" }}>
                  From Harlem to Vallado
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}