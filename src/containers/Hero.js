import Image from "next/image";

import icon from "@/assets/img/hero/icon.svg"


const Hero = () => {

    return (
        <div className="hero-wrapper">
            <div className="hero-container">
                <div className="hero-content">
                    <h1>Music is our meeting place and we have a seat waiting for you.</h1>
                    <p>An annual 2 day gathering of music and stories take over downtown Miami.</p>
                </div>

                <div className="float-icon-wrapper">
                    <Image src={icon} alt="Frequent Seat Icon"/>
                </div>
            </div>

        </div>

    );
};

export default Hero;