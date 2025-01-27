import Image from "next/image";

import logo from "@/assets/img/navbar/frequent-logo.svg"

const Navbar = () => {

    return (
        <header className="navbar-wrapper">
            <div className="logo-wrapper">
                <Image src={logo} alt="Frequent Seat"/>
            </div>

            <div className="links-wrapper">
                <button>About</button>
                <button>Partner with Us</button>
                <button>Contact</button>
            </div>
        </header>

    );
};

export default Navbar;