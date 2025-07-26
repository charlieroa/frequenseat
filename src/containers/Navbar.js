import Image from "next/image";
import Link from "next/link"; // <-- esta línea es la clave

import logo from "@/assets/img/navbar/frequent-logo.svg";

const Navbar = () => {
  return (
    <header className="navbar-wrapper">
      <div className="logo-wrapper">
        <Image src={logo} alt="Frequent Seat" />
      </div>

    <div className="links-wrapper">
  <Link href="/#about">
    <button>About</button>
  </Link>

  <Link href="/web-series">
    <button>The Web Series</button>
  </Link>

  <Link href="/#social">
    <button>Social</button>
  </Link>

  <Link href="/#partner-with-us">
    <button>Partner with Us</button>
  </Link>

  <Link href="/#contact">
    <button>Contact</button>
  </Link>
</div>
    </header>
  );
};

export default Navbar;
