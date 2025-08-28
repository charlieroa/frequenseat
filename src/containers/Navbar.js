import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/img/navbar/frequent-logo.svg";

const Navbar = () => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Efecto para el fondo del navbar al hacer scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Efecto para bloquear el scroll del body cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function para re-habilitar el scroll si el componente se desmonta
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);


  const isActive = (href) =>
    router.asPath === href || router.asPath.startsWith(href);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`navbar-wrapper ${scrolled ? "scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`}>
      <div className="logo-wrapper">
        <Link href="/#about" onClick={closeMenu}>
          <Image src={logo} alt="Frequent Seat" />
        </Link>
      </div>

      {/* El wrapper de los links ahora tiene una clase condicional */}
      <nav className={`links-wrapper ${isMenuOpen ? "open" : ""}`}>
        <Link href="/#about">
          <button className={isActive("/#about") ? "active" : ""} onClick={closeMenu}>About</button>
        </Link>
        <Link href="/web-series">
          <button className={isActive("/web-series") ? "active" : ""} onClick={closeMenu}>
            The Web Series
          </button>
        </Link>
        <Link href="/social">
          <button className={isActive("/social") ? "active" : ""} onClick={closeMenu}>Social</button>
        </Link>
        <Link href="/#partner-with-us">
          <button className={isActive("/#partner-with-us") ? "active" : ""} onClick={closeMenu}>
            Partner with Us
          </button>
        </Link>
        <Link href="/#contact">
          <button className={isActive("/#contact") ? "active" : ""} onClick={closeMenu}>
            Contact
          </button>
        </Link>
      </nav>

      {/* Botón de Hamburguesa para móvil */}
      <button 
        className="hamburger-menu" 
        onClick={toggleMenu} 
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      <style jsx>{`
        .navbar-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 999;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 40px;
          background: transparent;
          transition: background 0.3s ease;
        }
        .navbar-wrapper.scrolled {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
        /* Cuando el menú móvil está abierto, el fondo siempre es sólido */
        .navbar-wrapper.menu-open {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
        }

        .links-wrapper {
          display: flex;
          gap: 25px;
        }
        .links-wrapper button {
          background: none;
          border: none;
          font: inherit;
          font-weight: 700;
          color: inherit;
          cursor: pointer;
          padding: 6px 0;
          position: relative;
        }
        .links-wrapper button.active::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: #000;
        }

        .hamburger-menu {
          display: none; /* Oculto en desktop */
          flex-direction: column;
          justify-content: space-around;
          width: 2rem;
          height: 2rem;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
          z-index: 1000;
        }
        .hamburger-line {
          width: 2rem;
          height: 0.2rem;
          background: #333;
          border-radius: 10px;
          transition: all 0.3s linear;
          position: relative;
          transform-origin: 1px;
        }

        /* ----- ESTILOS RESPONSIVE ----- */
        @media (max-width: 768px) {
          .navbar-wrapper {
            padding: 10px 20px; /* Menos padding en móvil */
          }
        
          .links-wrapper {
            /* Transforma el contenedor de enlaces en un menú de pantalla completa */
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 40px;
            
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);

            /* Oculta el menú fuera de la pantalla por defecto */
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
          }

          .links-wrapper.open {
            transform: translateX(0); /* Muestra el menú cuando está abierto */
          }

          .links-wrapper button {
            font-size: 1.5rem; /* Letra más grande para móvil */
            color: #333;
          }

          .hamburger-menu {
            display: flex; /* Muestra el botón de hamburguesa en móvil */
          }
          
          /* Animación del botón a 'X' */
          .menu-open .hamburger-line:nth-child(1) {
             transform: rotate(45deg);
          }
          .menu-open .hamburger-line:nth-child(2) {
            opacity: 0;
            transform: translateX(20px);
          }
          .menu-open .hamburger-line:nth-child(3) {
            transform: rotate(-45deg);
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;