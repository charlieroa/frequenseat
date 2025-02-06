import Link from "next/link";

const Footer = () => {

    return (
        <footer className="footer-wrapper" id="contact">
            <div className="footer-container">

                <div className="bg-animation"></div>

                <div className="footer-content gsapFadeInScroll">

                    <div className="form-wrapper">
                        <p className="heading">Experience the songs at the center of our gathering and be part of the story that brings them to life.</p>

                        <p className="form-heading">Take a Seat</p>
                        <form>
                            <div className="fields-wrapper">
                                <div className="input-wrapper">
                                    <input type="text" placeholder="Name" />
                                </div>

                                <div className="input-wrapper">
                                    <input type="text" placeholder="Company" />
                                </div>

                                <div className="input-wrapper">
                                    <input type="email" placeholder="E-mail" />
                                </div>

                                <div className="input-wrapper">
                                    <input type="text" placeholder="Message" />
                                </div>

                            </div>


                            <button type="submit" className="btn-submit">Submit</button>

                            <select name="pets" id="pet-select" className="drop-down">
                                <option value="">How would you like to get involved?</option>

                                <option value="Collaborate">Collaborate</option>
                                <option value="Sponsor">Sponsor</option>
                                <option value="hamster">Hamster</option>
                                <option value="Press">Press</option>
                                <option value="General Inquiry">General Inquiry</option>
                            </select>
                        </form>

                        {/* <p className="drop-down">How would you like to get involved?</p> */}
                    </div>

                    <div className="social-wrapper">
                        <p className="heading">Social</p>

                        <div className="columns-wrapper">
                            <div className="column">
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Instagram</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Facebook</a>
                                <a href="https://www.instagram.com/latentestudio" target="_blank" rel="noopener noreferrer">Tik Tok</a>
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