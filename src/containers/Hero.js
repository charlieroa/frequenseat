import { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = ({ data }) => {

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
    }, []);

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false, // Ocultamos las flechas por defecto
        appendDots: dots => (
            <div
              style={{
                position: 'absolute',
                bottom: '25px',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                padding: '0'
              }}
            >
              <ul style={{ margin: "0px" }}> {dots} </ul>
            </div>
        ),
        customPaging: i => (
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#666405",
                margin: '0 5px'
              }}
            >
            </div>
        )
    };

    return (
        <div className="hero-wrapper">
            <div className="hero-container">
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

                <Slider {...settings}>
                    <div className="hero-content">
                        <h1 className="wordsUpHero">Music is our meeting place, and we have a seat waiting for you.</h1>
                        <p className="hero-description">We are a community that celebrates music and the stories it inspires.</p>
                    </div>
                    <div className="hero-video-content">
                        <div style={{ position: 'relative', paddingTop: '56.25%', height: 0 }}>
                            <iframe
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                src="https://www.youtube.com/embed/rw4i32HPYkw" // ¡OJO! Reemplaza con la URL de tu video
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen>
                            </iframe>
                        </div>
                    </div>
                </Slider>
            </div>
        </div>
    );
};

export default Hero;