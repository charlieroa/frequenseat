import Head from "next/head";
import { useRef } from "react";
import Navbar from "@/containers/Navbar";

/* ========= Tarjeta de VIDEO LOCAL (9:16) ========= */
function ShortCard({ src, title, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="card video-card">
      <div className="thumb">
        <video
          src={src}
          controls
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div className="meta">
        <p className="title">{title}</p>
      </div>

      <style jsx>{`
        .card {
          width: var(--card-w);
          border-radius: 16px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          background: #fff;
          box-shadow: 0 1px 0 rgba(0,0,0,.04);
          scroll-snap-align: start;
        }
        .video-card {
          display: flex;
          flex-direction: column;
          height: var(--card-h);
        }
        .thumb {
          width: 100%;
          flex: 1;
          background: #000;
          position: relative;
        }
        .meta {
          padding: 8px 10px;
          display: flex;
          align-items: center;
          height: var(--meta-h);
          box-sizing: border-box;
          border: 1px solid rgba(0,0,0,.06);
          border-top: 0;
          border-radius: 0 0 16px 16px;
          background: #fff;
        }
        .title {
          margin: 0;
          font-weight: 700;
          font-size: .9rem;
          line-height: 1.3;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      `}</style>
    </a>
  );
}

/* ========= Tarjeta de INFO ========= */
function InfoCard({ title, description, logoSrc, logoAlt }) {
  return (
    <div className="card info-card">
      <div className="info">
        <div className="info-inner">
          {logoSrc ? (
            <img src={logoSrc} alt={logoAlt || title} className="info-logo" />
          ) : (
            <h3 className="info-title">{title}</h3>
          )}
          <p className="info-desc">{description}</p>
        </div>
      </div>

      <style jsx>{`
        .card {
          width: var(--card-w);
          border-radius: 16px;
          overflow: hidden;
          scroll-snap-align: start;
          background: #101010;
          color: #fff;
        }
        .info {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 20px 18px;
          box-sizing: border-box;
          background: radial-gradient(1200px 400px at 20% -20%, #303030, #141414 60%, #0d0d0d 100%);
          border: 1px solid rgba(255,255,255,.06);
          border-radius: 16px;
        }
        .info-inner { max-width: calc(var(--card-w) - 36px); }
        .info-title {
          margin: 0 0 10px 0;
          font-size: 1.08rem;
          font-weight: 900;
          letter-spacing: .3px;
        }
        .info-logo {
          display: block;
          height: 28px;        /* Altura del logo dentro de la tarjeta info */
          margin: 0 0 10px 0;
          object-fit: contain;
        }
        .info-desc {
          margin: 0;
          font-size: .94rem;
          line-height: 1.55;
          color: #e6e6e6;
          display: -webkit-box;
          -webkit-line-clamp: 9;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

/* ========= Fila tipo Netflix ========= */
function Row({ sectionTitle, sectionDescription, items, logoSrc, logoAlt }) {
  const railRef = useRef(null);

  const scrollByCards = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector(".card");
    const step = card ? card.getBoundingClientRect().width + 22 : 240;
    rail.scrollBy({ left: dir * step * 3, behavior: "smooth" });
  };

  return (
    <section className="row">
      <header className="row-head">
        {logoSrc ? (
          <img src={logoSrc} alt={logoAlt || sectionTitle} className="row-logo" />
        ) : (
          <h2>{sectionTitle}</h2>
        )}
      </header>

      <div className="rail-wrap">
        <button className="nav left" aria-label="prev" onClick={() => scrollByCards(-1)}>‹</button>

        <div className="rail" ref={railRef}>
          <InfoCard
            title={sectionTitle}
            description={sectionDescription}
            logoSrc={logoSrc}
            logoAlt={logoAlt || sectionTitle}
          />
          {items.map((v, i) => (
            <ShortCard key={i} {...v} />
          ))}
        </div>

        <button className="nav right" aria-label="next" onClick={() => scrollByCards(1)}>›</button>
        <div className="fade left" />
        <div className="fade right" />
      </div>

      <style jsx>{`
        .row { margin-bottom: 54px; }
        .row-head { padding-inline: 6px; }
        .row-head h2 { margin: 0 0 14px; font-size: 1.28rem; letter-spacing: .2px; }
        .row-logo {
          display: block;
          height: 50px;      /* Altura del logo en el encabezado */
          margin: 0 0 14px 0;
          object-fit: contain;
        }
        .rail-wrap { position: relative; }
        .rail {
          --gap: 22px;
          display: grid;
          grid-auto-flow: column;
          grid-auto-columns: max-content;
          column-gap: var(--gap);
          overflow-x: auto;
          padding: 10px 10px 12px;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
        }
        .rail::-webkit-scrollbar { display: none; }
        .nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          border: 0;
          width: 44px;
          height: 44px;
          border-radius: 999px;
          background: rgba(0,0,0,.55);
          color: #fff;
          font-size: 28px;
          line-height: 44px;
          cursor: pointer;
          display: none;
        }
        .nav.left  { left: 4px; }
        .nav.right { right: 4px; }
        .fade {
          position: absolute;
          top: 0; bottom: 0; width: 64px; z-index: 1; pointer-events: none; display: none;
        }
        .fade.left  { left: 0;  background: linear-gradient(90deg, rgba(255,255,255,.92), rgba(255,255,255,0)); }
        .fade.right { right: 0; background: linear-gradient(270deg, rgba(255,255,255,.92), rgba(255,255,255,0)); }
        @media (min-width: 900px) {
          .nav, .fade { display: block; }
        }
      `}</style>
    </section>
  );
}

/* ========= Copys & Data ========= */
const copy = {
  social: "Our short-form storytelling captures the pulse of Frequent Seat in 30–90 seconds. Discover the stories of music lovers and emerging artists, along with our curated selections. One story at a time.",
  fq: "Thought-provoking prompts designed to spark introspection, discussion, and deeper appreciation of music's role in our lives.",
  emerging: "Portraying emerging talent telling their story behind their music.",
};

/* ========= Data ========= */
const frequentQuestionsLocal = [
  { src: "/assets/video/4.mp4", title: "Frequent Question 4", href: "https://www.instagram.com/p/DMOvQZjMteU/" },
  { src: "/assets/video/1.mp4", title: "Frequent Question 1", href: "https://www.instagram.com/p/DMjGZcRMPNH/" },
  { src: "/assets/video/2.mp4", title: "Frequent Question 2", href: "https://www.instagram.com/p/DNRcNITxstt/" },
];

const emergingSeatLocal = [
  { src: "/assets/video/3.mp4", title: "Emerging Seat 3", href: "https://www.instagram.com/p/DNGN9DxMmZW/" },
];

/* ========= Página ========= */
export default function Social() {
  return (
    <>
      <Head>
        <title>Social | Frequent Seat</title>
        <meta name="description" content="Frequent Seat — Social" />
      </Head>

      <Navbar />

      <main className="page">
        <section className="welcome">
          <h1>Social</h1>
          <p>{copy.social}</p>
        </section>

        {/* Row con logo de Frequent Questions */}
        <Row
          sectionTitle="Frequent Questions"
          sectionDescription={copy.fq}
          items={frequentQuestionsLocal}
          logoSrc="/assets/img/quetions.png"
          logoAlt="Frequent Questions"
        />

        {/* Row con logo de Emerging Seat */}
        <Row
          sectionTitle="Emerging Seat"
          sectionDescription={copy.emerging}
          items={emergingSeatLocal}
          logoSrc="/assets/img/Emergin.png"
          logoAlt="Emerging Seat"
        />
      </main>

      <style jsx>{`
        :global(:root) {
          --card-w: 220px;
          --meta-h: 56px;
          --card-h: calc((var(--card-w) * 16 / 9) + var(--meta-h));
        }
        .page {
          max-width: 1300px;
          margin: 0 auto;
          padding: 56px 28px 48px;
        }
        .welcome {
          border: 1px solid rgba(0,0,0,.06);
          background: transparent;   /* 👈 Ajuste: fondo eliminado */
          border-radius: 16px;
          padding: 26px 22px;
          margin: 44px 0 36px;
        }
        .welcome h1 { margin: 0 0 8px; font-size: 1.65rem; }
        .welcome p  { margin: 0; line-height: 1.65; color: #31343a; }
        @media (max-width: 520px) {
          :global(:root) {
            --card-w: 180px;
            --meta-h: 52px;
          }
          .page { padding: 40px 16px 36px; }
        }
      `}</style>
    </>
  );
}
