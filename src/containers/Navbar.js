import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/img/navbar/frequent-logo.svg";

const Navbar = () => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) =>
    router.asPath === href || router.asPath.startsWith(href);

  return (
    <header className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}>
      <div className="logo-wrapper">
        <Link href="/#about">
          <Image src={logo} alt="Frequent Seat" />
        </Link>
      </div>

      <div className="links-wrapper">
        <Link href="/#about">
          <button className={isActive("/#about") ? "active" : ""}>About</button>
        </Link>
        <Link href="/web-series">
          <button className={isActive("/web-series") ? "active" : ""}>
            The Web Series
          </button>
        </Link>
        <Link href="/social">
          <button className={isActive("/social") ? "active" : ""}>Social</button>
        </Link>
        <Link href="/#partner-with-us">
          <button className={isActive("/#partner-with-us") ? "active" : ""}>
            Partner with Us
          </button>
        </Link>
        <Link href="/#contact">
          <button className={isActive("/#contact") ? "active" : ""}>
            Contact
          </button>
        </Link>
      </div>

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
        }
        .links-wrapper {
          display: flex;
          gap: 25px; /* Menos separación */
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
      `}</style>
    </header>
  );
};

export default Navbar;
