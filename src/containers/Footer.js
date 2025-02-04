import Link from "next/link";

const Footer = () => {

    return (
        <footer className="footer-wrapper">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="form-wrapper">
                        <p className="heading">Experience the songs at the center of our gathering and be part of the story that brings them to life.</p>

                        <p className="form-heading">Take a Seat</p>
                        <form>
                            <div className="fields-wrapper">
                                <input type="text" placeholder="Name" />
                                <input type="text" placeholder="Company" />
                                <input type="email" placeholder="E-mail" />
                                <input type="text" placeholder="Message" />
                            </div>


                            <button type="submit" className="btn-submit">Submit</button>
                        </form>

                        <p className="drop-down">How would you like to get involved?</p>
                    </div>

                    <div className="social-wrapper">
                        <p className="heading">Social</p>

                        <div className="columns-wrapper">
                            <div className="column">
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Instagram</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Facebook</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Tik Tok</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Spotify</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">hello@frequentseat.com</a>

                            </div>

                            <div className="column column-2">
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Collaborate</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Sponsor</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Press</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">General Inquiry</a>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="left-side">
                    <p>© 2025 Frequent Seat</p>
                    <Link href={"/"}>Privacy Policy</Link>
                    <Link href={"/"}>Terms and Conditions</Link>
                </div>

                <div className="right-side">
                    <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Creative Strategy</a>
                </div>
            </div>

        </footer>

    );
};

export default Footer;