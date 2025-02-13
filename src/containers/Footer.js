import Link from "next/link";
import { useEffect, useState } from "react";

const Footer = () => {

    const [enviado, setEnviado] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        Name: '',
        Company: '',
        Email: '',
        Message: '',
        GetInvolved: '',
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        // Envía el formulario a Netlify
        try {
            await fetch('/__forms.html', {
                method: "POST",
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            setEnviado(true);
            // Limpiar los campos del formulario
            setFormData({
                Name: '',
                Company: '',
                Email: '',
                Message: '',
                GetInvolved: '',
            });
        } catch (error) {
            setError("An error occurred while submitting the form. Please try again later.");
        }
    };


    useEffect(() => {

        const interBubble = document.querySelector('.interactive3');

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
        <footer className="footer-wrapper" id="contact">
            <div className="footer-container">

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
                        <div className="interactive3"></div>
                    </div>
                </div>

                <div className="footer-content gsapFadeInScroll">

                    <div className="form-wrapper">
                        <p className="heading">Experience the songs at the center of our gathering and be part of the story that brings them to life.</p>

                        <p className="form-heading">Take a Seat</p>
                        <form
                            id="takeASeatForm"
                            name="takeASeat"
                            onSubmit={handleSubmit}
                        >
                            <input type="hidden" name="bot-field" />
                            <input type="hidden" name="form-name" value="takeASeat" />

                            <div className="fields-wrapper">
                                <div className="input-wrapper">
                                    <input type="text" placeholder="Name" required name="Name" value={formData.Name} onChange={handleChange} />
                                </div>

                                <div className="input-wrapper">
                                    <input type="text" placeholder="Company" required name="Company" value={formData.Company} onChange={handleChange} />
                                </div>

                                <div className="input-wrapper">
                                    <input type="email" placeholder="Email" required name="Email" value={formData.Email} onChange={handleChange} />
                                </div>

                                <div className="input-wrapper">
                                    <input type="text" placeholder="Message" required name="Message" value={formData.Message} onChange={handleChange} />
                                </div>

                            </div>


                            <button type="submit" className="btn-submit">Submit</button>

                            <select name="GetInvolved" id="get-involved-select" className="drop-down" required value={formData.GetInvolved} onChange={handleChange}>
                                <option value="">How would you like to get involved?</option>

                                <option value="Collaborate">Collaborate</option>
                                <option value="Sponsor">Sponsor</option>
                                <option value="Press">Press</option>
                                <option value="General Inquiry">General Inquiry</option>
                            </select>



                            {error && (
                                <p className="message-form" style={{ color: '#ff6a6a', marginTop: '20px' }}>
                                    {error}
                                </p>
                            )}
                            {enviado && !error && (
                                <p className="message-form" style={{ color: 'black', marginTop: '20px' }}>
                                    Thank you for reaching out. We will be in touch with you soon.
                                </p>
                            )}
                        </form>

                        {/* <p className="drop-down">How would you like to get involved?</p> */}
                    </div>

                    <div className="social-wrapper">
                        <p className="heading">Social</p>

                        <div className="columns-wrapper">
                            <div className="column">
                                <a href="https://www.instagram.com/frequentseat/" target="_blank" rel="noopener noreferrer">Instagram</a>
                                <a href="https://business.facebook.com/latest/home?asset_id=571550056030964" target="_blank" rel="noopener noreferrer">Facebook</a>
                                <a href="https://www.tiktok.com/@frequentseat" target="_blank" rel="noopener noreferrer">Tik Tok</a>
                                <a href="https://open.spotify.com/playlist/6HSgPZdMx8ZCQ6iugg1LSC?si=kJSzlXo6SFeOoQyWExQvDw" target="_blank" rel="noopener noreferrer">Spotify</a>
                                <a href="mailto:hello@frequentseat.com" target="_blank" rel="noopener noreferrer">hello@frequentseat.com</a>

                            </div>

                            {/* <div className="column column-2">
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Collaborate</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Sponsor</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Press</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">General Inquiry</a>

                            </div> */}
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom gsapFadeInScroll">
                <div className="left-side">
                    <p>© {new Date().getFullYear()} Frequent Seat</p>
                    <Link href={"/FS_Privacy Policy.pdf"} target="_blank" rel="noopener noreferrer">Privacy Policy</Link>
                    <Link href={"/FS_Terms&Conditions.pdf"} target="_blank" rel="noopener noreferrer">Terms and Conditions</Link>
                </div>

                <div className="right-side">
                    <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Creative Strategy</a>
                </div>

                <div className="left-side-mobile">
                    <p>© {new Date().getFullYear()} Frequent Seat</p>
                    <Link href={"/FS_Privacy Policy.pdf"} target="_blank" rel="noopener noreferrer">Privacy Policy</Link>
                </div>

                <div className="right-side-mobile">
                    <Link href={"/FS_Terms&Conditions.pdf"} target="_blank" rel="noopener noreferrer">Terms and Conditions</Link>
                    <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Creative Strategy</a>
                </div>
            </div>


        </footer>

    );
};

export default Footer;