import { useState, useEffect } from "react";
import Navbar from "@/containers/Navbar";
import Head from "next/head";

// --- DATOS ACTUALIZADOS ---
// Se define la información del episodio principal directamente
const currentEpisode = {
  description: `An intimate conversation between Colombian musician & composer Junior Zamora and Arturo Nuñez, co-founder of Dennis Hiffman.

In this first episode, we sit down with them to explore music, community, identity, and purpose. Through shared memories, rhythms, and quiet moments, we discover that music is more than sound.`,
  credits: [
    "Creative Commons license (BY-NC-ND)",
    "Archival video from U.S. National Archives, Library of Congress",
    "Licensed stock music (FreeBeats.io, Epidemic Sound)",
    "Authorized third-party content",
  ],
};

// Datos para el video relacionado
const relatedVideoData = {
  thumbnail: "https://img.youtube.com/vi/rw4i32HPYkw/hqdefault.jpg",
  title: "Behind The Scenes: From Harlem to Vallado",
  youtubeUrl: "https://www.youtube.com/watch?v=rw4i32HPYkw",
};

// Datos para la sección de Shorts
const shortsData = [
  {
    videoId: "Uibr5JdyUdQ",
    title:
      "Junior Zamora & Arturo Nuñez Curated a Playlist About How Deep Gospel Influenced Music..",
    views: "2.1K vistas",
  },
  {
    videoId: "mV3ad6sNI0c",
    title:
      "Arturo Nuñez on why Gospel Deserves Its Own Day at Dante’s HiFi+ #shorts",
    views: "3.5K vistas",
  },
  {
    videoId: "rNw_UbAA5Fw",
    title:
      "Arturo Nuñez Explains The Hidden Japanese Tradition Behind Dante’s HiFi+",
    views: "1.8K vistas",
  },
  {
    videoId: "xEUTzrFUQ_4",
    title:
      "Junior Zamora’s mom wanted him in the military—not music. But he had a calling he couldn’t ignore.",
    views: "5.2K vistas",
  },
  {
    videoId: "1z6Zc1d8sqQ",
    title: "Junior Zamora - Vallado 3 (Acoustic Version)",
    views: "10K vistas",
  },
  {
    videoId: "QKuRh3695Po",
    title:
      "Frequent Seat | S1E1 Arturo Nuñez feat. Junior Zamora (Teaser)",
    views: "8.7K vistas",
  },
  {
    videoId: "Ng5IBBV3n3U",
    title:
      "Arturo Nuñez shares Quincy Jones’ life advice. A short masterclass in purpose+storytelling. #Shorts",
    views: "4.1K vistas",
  },
  {
    videoId: "8Ha5LSJW5s8",
    title: "What's your Frequent Seat",
    views: "1.4K vistas",
  },
];

export default function WebSeriesPage() {
  const [isCreditsOpen, setIsCreditsOpen] = useState(true);
  const [copyStatus, setCopyStatus] = useState("Link");
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  const handleCopyLink = () => {
    if (!pageUrl) return;
    navigator.clipboard
      .writeText(pageUrl)
      .then(() => {
        setCopyStatus("Copiado!");
        setTimeout(() => setCopyStatus("Link"), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
        alert("No se pudo copiar el enlace.");
      });
  };

  const handleShare = () => {
    setIsSocialShareOpen(true);
  };

  const shareText = encodeURIComponent(
    "Mira este episodio de la serie web: From Harlem to Vallado."
  );
  const shareUrlEncoded = encodeURIComponent(pageUrl);

  const socialLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrlEncoded}`,
    twitter: `https://twitter.com/intent/tweet?url=${shareUrlEncoded}&text=${shareText}`,
    whatsapp: `https://api.whatsapp.com/send?text=${shareText}%20${shareUrlEncoded}`,
  };

  return (
    <>
      <Head>
        <title>The Web Series | Frequent Seat</title>
        <meta name="description" content="Discover our exclusive web series" />
      </Head>

      <Navbar />

      {/* --- MODAL PARA COMPARTIR EN REDES --- */}
      {isSocialShareOpen && (
        <div style={overlayStyle} onClick={() => setIsSocialShareOpen(false)}>
          <div
            style={modalStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginTop: 0, marginBottom: "1.5rem" }}>
              Compartir en
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <a
                href={pageUrl ? socialLinks.facebook : "#"}
                target="_blank"
                rel="noopener noreferrer"
                style={socialButtonStyle}
              >
                Facebook
              </a>
              <a
                href={pageUrl ? socialLinks.twitter : "#"}
                target="_blank"
                rel="noopener noreferrer"
                style={socialButtonStyle}
              >
                Twitter (X)
              </a>
              <a
                href={pageUrl ? socialLinks.whatsapp : "#"}
                data-action="share/whatsapp/share"
                target="_blank"
                rel="noopener noreferrer"
                style={socialButtonStyle}
              >
                WhatsApp
              </a>
            </div>
            <button
              onClick={() => {
                handleCopyLink();
                alert("Enlace copiado al portapapeles!");
              }}
              style={{
                ...socialButtonStyle,
                marginTop: "1.5rem",
                backgroundColor: "#e0e0e0",
                color: "#333",
              }}
            >
              Copiar Enlace
            </button>
          </div>
        </div>
      )}

      <main
        style={{ padding: "2rem", maxWidth: "960px", margin: "auto" }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            marginBottom: "1.5rem",
            marginTop: "3.5rem",
          }}
        >
          S1 - E1 From Harlem to Vallado
        </h1>

        {/* PRIMER VIDEO (ACTUALIZADO) */}
        <div
          style={{
            position: "relative",
            paddingBottom: "56.25%",
            height: 0,
            marginBottom: "2rem",
          }}
        >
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

        <p
          style={{
            lineHeight: "1.6",
            marginTop: "1.5rem",
            whiteSpace: "pre-line",
          }}
        >
          {currentEpisode.description}
        </p>

        <h3 style={{ marginTop: "2rem", fontWeight: "bold" }}>
          Behind The Scenes
        </h3>

        <div
          style={{
            position: "relative",
            paddingBottom: "56.25%",
            height: 0,
            marginTop: "1rem",
          }}
        >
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

        {/* --- Sección de Compartir (CAMBIO APLICADO) --- */}
        <div style={{ marginBottom: "1rem" }}>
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

        {/* --- Acordeón de Créditos --- */}
        <div style={{ marginBottom: "2rem" }}>
          <div
            onClick={() => setIsCreditsOpen(!isCreditsOpen)}
            style={{
              padding: "1rem 0",
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h4 style={{ margin: 0 }}>CREDITS & LICENSES</h4>
            <span
              style={{
                transform: isCreditsOpen ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
              }}
            >
              ▶
            </span>
          </div>

          {isCreditsOpen && (
            <div style={{ padding: "0 0 1.5rem" }}>
              <ul style={{ paddingLeft: "20px" }}>
                {currentEpisode.credits.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* --- SECCIÓN "RELATED VIDEOS" --- */}
        <h3 style={{ marginTop: "3rem", fontWeight: "bold" }}>
          Related videos
        </h3>
        <div style={{ marginTop: "1.5rem" }}>
          <a
            href={relatedVideoData.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                cursor: "pointer",
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                overflow: "hidden",
                transition: "transform 0.2s ease",
                maxWidth: "350px",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <img
                src={relatedVideoData.thumbnail}
                alt={relatedVideoData.title}
                style={{ width: "100%", display: "block" }}
              />
              <div style={{ padding: "1rem" }}>
                <p
                  style={{
                    fontSize: "1rem",
                    fontWeight: "bold",
                    margin: 0,
                  }}
                >
                  {relatedVideoData.title}
                </p>
              </div>
            </div>
          </a>
        </div>

        {/* --- Sección de Shorts --- */}
        <h3 style={{ marginTop: "3rem", fontWeight: "bold" }}>Shorts</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "1.5rem 1rem",
            marginTop: "1.5rem",
          }}
        >
          {shortsData.map((short) => (
            <a
              key={short.videoId}
              href={`https://www.youtube.com/shorts/${short.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{ cursor: "pointer" }}>
                <div
                  style={{
                    position: "relative",
                    paddingBottom: "177.77%",
                    height: 0,
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "#000",
                  }}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${short.videoId}/hq720.jpg`}
                    alt={short.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </div>
                <div style={{ padding: "0.5rem 0" }}>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: "bold",
                      margin: 0,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      minHeight: "2.7em",
                    }}
                  >
                    {short.title}
                  </p>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "#555",
                      margin: "0.25rem 0 0",
                    }}
                  >
                    {short.views}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>
    </>
  );
}

// --- ESTILOS ---

const buttonLinkStyle = {
  background: "none",
  border: "none",
  color: "#0070f3",
  textDecoration: "underline",
  cursor: "pointer",
  font: "inherit",
  padding: "0 0.25rem",
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "white",
  padding: "2rem",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "300px",
  textAlign: "center",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
};

// --- ESTILO ACTUALIZADO ---
const socialButtonStyle = {
  display: "block",
  padding: "0.75rem 1rem",
  borderRadius: "8px",
  backgroundColor: "black", // Fondo negro
  color: "white", // Letra blanca
  textDecoration: "none",
  fontWeight: "bold",
  transition: "opacity 0.2s",
  border: "none",
  width: "100%",
  cursor: "pointer",
};
