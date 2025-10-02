import { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = ({ data }) => {
  useEffect(() => {
    const interBubble = document.querySelector(".interactive2");
    if (!interBubble) return;

    let curX = 0,
      curY = 0,
      tgX = 0,
      tgY = 0;

    function move() {
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      interBubble.style.transform = `translate(${Math.round(
        curX
      )}px, ${Math.round(curY)}px)`;
      requestAnimationFrame(move);
    }

    const onMouseMove = (e) => {
      tgX = e.clientX;
      tgY = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove);
    move();
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          bottom: "25px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          padding: 0,
        }}
      >
        <ul style={{ margin: 0 }}>{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "#666405",
          margin: "0 5px",
        }}
      />
    ),
  };

  const youtubeVideoId = "fWyXM796PXs";
  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${youtubeVideoId}`;
  const youtubeChannelUrl = data?.youtubeUrl || youtubeWatchUrl;

  return (
    <div className="hero-wrapper">
      {/* Fondo gradiente */}
      <div className="gradient-bg">
        <svg xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="goo">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="10"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>
        <div className="gradients-container">
          <div className="g1"></div>
          <div className="g2"></div>
          <div className="g3"></div>
          <div className="g4"></div>
          <div className="g5"></div>
          <div className="interactive2"></div>
        </div>
      </div>

      {/* Contenido */}
      <div className="hero-container">
        <Slider {...settings}>
          {/* SLIDE 1 — Izquierda */}
          <div className="hero-content">
            <h1 className="wordsUpHero">
              Music is our meeting place, and we have a seat waiting for you.
            </h1>
            <p className="hero-description">
              We are a community that celebrates music and the stories it
              inspires.
            </p>
          </div>

          {/* SLIDE 2 — Video centrado + CTA */}
          <div className="hero-video-slide">
            <div className="video-stack">
              <div className="video-box">
                <iframe
                  className="video-iframe"
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* CTA: Watch now */}
              <div className="hero-cta">
                <span className="cta-text">Watch now, streaming on YouTube</span>
                <a
                  className="cta-link"
                  href={youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open our YouTube page"
                >
                  Go to our YouTube
                </a>
              </div>
            </div>
          </div>
        </Slider>
      </div>

      <style jsx>{`
        /* Hero */
        .hero-wrapper {
          position: relative;
          min-height: 85vh;
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
        }
        .gradient-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-container {
          position: relative;
          z-index: 1;
          height: 85vh;
        }

        :global(.slick-slider),
        :global(.slick-list),
        :global(.slick-track) {
          height: 100%;
        }
        :global(.slick-slide > div) {
          height: 100%;
          width: 100%;
        }

        /* SLIDE 1 */
        .hero-content {
          height: 100%;
          width: 100%;
          padding: 64px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: left;
        }

        /* SLIDE 2 */
        .hero-video-slide {
          height: 100%;
          width: 100%;
          padding: 24px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .video-stack {
          width: 100%;
          max-width: 1400px;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 24px;
          padding-top: 5vh;
          box-sizing: border-box;
        }

        .video-box {
          width: 100%;
          aspect-ratio: 16 / 9;
          flex: 1;
          min-height: 0;
        }
        .video-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          border-radius: 14px;
          display: block;
        }

        /* CTA debajo del video */
        .hero-cta {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
          flex-shrink: 0;
          margin-bottom: 2rem; /* AÑADIDO: Margen inferior solicitado */
        }
        .cta-text {
          font-family: "Otterco", sans-serif;
          font-size: 1.05rem;
          line-height: 1.3;
          letter-spacing: 0.2px;
          opacity: 0.95;
        }
        .cta-link {
          display: inline-block;
          padding: 10px 16px;
          border-radius: 999px;
          text-decoration: none;
          font-weight: 600;
          border: 1px solid rgba(0, 0, 0, 0.2);
          transition: transform 0.15s ease, background-color 0.2s ease,
            border-color 0.2s ease;
        }
        .cta-link:hover {
          transform: translateY(-1px);
          background-color: rgba(0, 0, 0, 0.05);
          border-color: rgba(0, 0, 0, 0.3);
        }

        /* Dots */
        :global(.slick-dots li div) {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          margin: 0 5px;
          transition: background-color 0.25s ease, opacity 0.25s ease,
            box-shadow 0.25s ease;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15) inset;
        }

        :global(.slick-slider:has(.slick-current[data-index="0"])
            .slick-dots
            li
            div) {
          background-color: #666405 !important;
          opacity: 0.8;
        }
        :global(.slick-slider:has(.slick-current[data-index="0"])
            .slick-dots
            li.slick-active
            div) {
          background-color: #000000 !important;
          opacity: 1;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25) inset;
        }

        :global(.slick-slider:has(.slick-current[data-index="1"])
            .slick-dots
            li
            div) {
          background-color: #ffb300 !important;
          opacity: 0.95;
        }
        :global(.slick-slider:has(.slick-current[data-index="1"])
            .slick-dots
            li.slick-active
            div) {
          background-color: #ff3b00 !important;
          opacity: 1;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25) inset;
        }

        @media (max-width: 992px) {
          .hero-content {
            padding: 48px 20px;
          }
          .video-stack {
            max-width: 1200px;
          }
        }
        @media (max-width: 768px) {
          .hero-wrapper,
          .hero-container {
            min-height: 75vh;
            height: 75vh;
          }
          .hero-content {
            padding: 40px 16px;
          }
          .hero-video-slide {
            padding: 16px;
          }
          .video-stack {
            max-width: 100%;
            padding-top: 4vh; /* Un poco menos de padding en móvil */
            gap: 16px; /* Menos espacio en móvil */
          }
        }
      `}</style>
    </div>
  );
};

export default Hero;