import { useEffect } from "react";

const Hero = () => {

    useEffect(() => {

        const interBubble = document.querySelector('.interactive2');

        if (!interBubble) return;

        let curX = 0;
        let curY = 0;
        let tgX = 0;
        let tgY = 0;

        function move() {
            curX += (tgX - curX) / 20;
            curY += (tgY - curY) / 20;
            interBubble.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`;
            requestAnimationFrame(move);
        }

        window.addEventListener('mousemove', (event) => {
            tgX = event.clientX;
            tgY = event.clientY;
        });

        move();

    }, [])

    return (
        <div className="hero-wrapper">
            <div className="hero-container">

                {/* <div className="bg-animation"></div> */}

                <div className="gradient-bg">
                    <svg xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <filter id="goo">
                                <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo" />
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

                <div className="hero-content">
                    <h1 className="wordsUpHero">Music is our meeting place and we have a seat waiting for you.</h1>
                    <p className="hero-description">We are a community that celebrates music and the stories it inspires.
                    </p>
                </div>
            </div>

        </div>

    );
};

export default Hero;