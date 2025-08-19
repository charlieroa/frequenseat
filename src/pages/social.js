import Head from "next/head";
import { useRef } from "react";
import Navbar from "@/containers/Navbar";

/* ========= Tarjeta de VIDEO (YouTube Shorts 9:16) ========= */
function ShortCard({ videoId, title, views, href }) {
  const url = href || `https://www.youtube.com/shorts/${videoId}`;
  const thumb = `https://i.ytimg.com/vi/${videoId}/hq720.jpg`;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="card video-card">
      <div className="thumb">
        <img src={thumb} alt={title} />
      </div>
      <div className="meta">
        <p className="title">{title}</p>
        {views ? <p className="views">{views}</p> : null}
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
        .video-card,
        .info-card,
        .insta-card,
        .soon-card {
          display: flex;
          flex-direction: column;
          height: var(--card-h);
        }
        .thumb {
          width: 100%;
          aspect-ratio: 9 / 16;
          background: #000;
          position: relative;
        }
        .thumb img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .3s ease;
          display: block;
        }
        .video-card:hover .thumb img { transform: scale(1.05); }
        .meta {
          padding: 12px 14px 12px;
          display: flex;
          flex-direction: column;
          height: var(--meta-h);
          box-sizing: border-box;
          border: 1px solid rgba(0,0,0,.06);
          border-top: 0;
          border-radius: 0 0 16px 16px;
          background: #fff;
        }
        .title {
          margin: 0;
          font-weight: 800;
          font-size: .98rem;
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          letter-spacing: .1px;
        }
        .views {
          margin: 6px 0 0;
          font-size: .84rem;
          color: #667;
        }
      `}</style>
    </a>
  );
}

/* ========= EMBED “solo video” de Instagram ========= */
function InstaEmbed({ url }) {
  const clean = url.endsWith("/") ? url : url + "/";
  const code =
    clean.split("/p/")[1]?.split("/")[0] ||
    clean.split("/reel/")[1]?.split("/")[0] ||
    "";

  const reelSrc = `https://www.instagram.com/reel/${code}/embed`;

  return (
    <div className="card insta-card">
      <div className="insta-frame-wrap">
        <iframe
          src={`${reelSrc}?omitscript=true`}
          width="100%"
          height="100%"
          allow="autoplay; encrypted-media; clipboard-write"
          allowFullScreen
          scrolling="no"
          frameBorder="0"
          title={`Instagram ${code}`}
        />
      </div>

      <style jsx>{`
        .insta-card {
          width: var(--card-w);
          height: var(--card-h);
          border-radius: 16px;
          overflow: hidden;
          scroll-snap-align: start;
          background: #000;
          display: flex;
        }
        .insta-frame-wrap {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .insta-frame-wrap :global(iframe) {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
}

/* ========= Tarjeta de INFO ========= */
function InfoCard({ title, description }) {
  return (
    <div className="card info-card">
      <div className="info">
        <div className="info-inner">
          <h3 className="info-title">{title}</h3>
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
        .info-desc {
          margin: 0;
          font-size: .94rem;
          line-height: 1.55;
          color: #e6e6e6;
          display: -webkit-box;
          -webkit-line-clamp: 11;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

/* ========= Tarjeta “Pronto…” ========= */
function SoonCard({ label = "Pronto…" }) {
  return (
    <div className="card soon-card" aria-label="Contenido próximamente">
      <div className="soon-wrap">
        <span className="soon-text">{label}</span>
      </div>

      <style jsx>{`
        .soon-card {
          width: var(--card-w);
          height: var(--card-h);
          border-radius: 16px;
          overflow: hidden;
          scroll-snap-align: start;
          background: linear-gradient(135deg, #111, #1a1a1a 50%, #0d0d0d);
          border: 1px solid rgba(255,255,255,.08);
          color: #fff;
          display: flex;
        }
        .soon-wrap {
          margin: auto;
          text-align: center;
          padding: 16px;
        }
        .soon-text {
          font-size: 1.05rem;
          font-weight: 800;
          letter-spacing: .3px;
          opacity: .95;
        }
      `}</style>
    </div>
  );
}

/* ========= Fila tipo Netflix ========= */
function Row({ sectionTitle, sectionDescription, items, isInstagram }) {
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
        <h2>{sectionTitle}</h2>
      </header>

      <div className="rail-wrap">
        <button className="nav left" aria-label="prev" onClick={() => scrollByCards(-1)}>‹</button>

        <div className="rail" ref={railRef}>
          {/* Siempre primero el InfoCard */}
          <InfoCard title={sectionTitle} description={sectionDescription} />

          {/* Contenido después del InfoCard */}
          {items.map((v, i) => {
            if (v?.placeholder) return <SoonCard key={`soon-${i}`} label={v.label || "Pronto…"} />;
            if (isInstagram)   return <InstaEmbed key={`ig-${i}`} url={v.url} />;
            return <ShortCard key={v.videoId || i} {...v} />;
          })}
        </div>

        <button className="nav right" aria-label="next" onClick={() => scrollByCards(1)}>›</button>
        <div className="fade left" />
        <div className="fade right" />
      </div>

      <style jsx>{`
        .row { margin-bottom: 54px; }
        .row-head { padding-inline: 6px; }
        .row-head h2 { margin: 0 0 14px; font-size: 1.28rem; letter-spacing: .2px; }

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
  social:
    "Our short-form storytelling captures the pulse of Frequent Seat in 30–90 seconds. Discover the stories of music lovers and emerging artists, along with our curated selections. One story at a time.",
  fq: "Thought-provoking prompts designed to spark introspection, discussion, and deeper appreciation of music's role in our lives.",
  swap: "Bridging generational and contrasting perspectives through music recommendations and the narratives behind them.",
  emerging: "Portraying emerging talent telling their story behind their music.",
  musts: "Curated recommendations spanning new releases, record labels, places, audio equipment, DJ sets & more.",
};

/* ========= Data ========= */
const frequentQuestionsInsta = [
  { url: "https://www.instagram.com/p/DNRcNITxstt/" },
  { url: "https://www.instagram.com/p/DMjGZcRMPNH/" },
  { url: "https://www.instagram.com/p/DMOvQZjMteU/" },
];

const emergingSeatInsta = [
  { url: "https://www.instagram.com/p/DNGN9DxMmZW/" },
];

/* Para las filas donde solo debe ir “Pronto…” */
const onlySoon = [{ placeholder: true, label: "Pronto…" }];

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

        {/* Frequent Questions: Instagram */}
        <Row
          sectionTitle="Frequent Questions"
          sectionDescription={copy.fq}
          items={frequentQuestionsInsta}
          isInstagram
        />

        {/* The Seat Swap: solo “Pronto…” */}
        <Row
          sectionTitle="The Seat Swap"
          sectionDescription={copy.swap}
          items={onlySoon}
        />

        {/* Emerging Seat: Instagram */}
        <Row
          sectionTitle="Emerging Seat"
          sectionDescription={copy.emerging}
          items={emergingSeatInsta}
          isInstagram
        />

        {/* Frequent Musts: solo “Pronto…” */}
        <Row
          sectionTitle="Frequent Musts"
          sectionDescription={copy.musts}
          items={onlySoon}
        />
      </main>

      <style jsx>{`
        :global(:root) {
          --card-w: 220px;
          --meta-h: 112px;
          --card-h: calc((var(--card-w) * 16 / 9) + var(--meta-h));
        }
        .page {
          max-width: 1300px;
          margin: 0 auto;
          padding: 56px 28px 48px;
        }
        .welcome {
          border: 1px solid rgba(0,0,0,.06);
          background: rgba(255,255,255,.75);
          border-radius: 16px;
          padding: 26px 22px;
          margin: 44px 0 36px;
        }
        .welcome h1 { margin: 0 0 8px; font-size: 1.65rem; }
        .welcome p  { margin: 0; line-height: 1.65; color: #31343a; }

        @media (max-width: 520px) {
          :global(:root) {
            --card-w: 180px;
            --meta-h: 110px;
          }
          .page { padding: 40px 16px 36px; }
        }
      `}</style>
    </>
  );
}
