import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

import tab1 from "@/assets/img/about/our-gathering.png"
import tab2 from "@/assets/img/about/why-miami.png"
import tab3 from "@/assets/img/about/our-team.png"

const About = () => {

    return (
        <div className="about-wrapper" id="about">

            <div className="about-heading">
                <h1 className="wordsUp">About Us</h1>
                <p className="gsapSlideInScroll">Artists, music enthusiasts, and subject matter experts from different disciplines are welcome to create a new story and a new song every year. </p>
            </div>

            <Tabs
                defaultActiveKey="OurGathering"
                transition={false}
                id="about-us-tabs"
                className="gsapSlideInScroll"
            >
                <Tab eventKey="OurGathering" title="Our Purpose">
                    <div className="content">
                        <div className="imageWrapper gsapFadeInScroll">
                            <Image src={tab1} alt="Event"></Image>
                        </div>
                        <div className="about">
                            <h2 className="wordsUp">Our Purpose</h2>
                            <p className="gsapSlideInScroll">
                            Frequent Seat is a celebration of the profound impact of music and the stories that arise when we experience it together. We are a collective of culture enthusiasts who aim to transcend de traditional festival experience, inspire thoughtful conversations, evoke emotions, and unveil new ways of perceiving our world.
                            </p>
                            <p className="list gsapSlideInScroll">
                                Conversation Panels <br/>
                                Storytelling Contest <br/>
                                Live Music Performances <br/>
                                Brand Experiences
                            </p>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="WhyMiami" title="Why Miami">
                    <div className="content">
                        <div className="imageWrapper">
                            <Image src={tab2} alt="Event"></Image>
                        </div>
                        <div className="about">
                            <h2>Why Miami?</h2>
                            <p>
                                Downtown Miami is home to a vibrant cultural energy with a booming investment landscape. Miami's accessibility, multicultural collaborations, and expanding entertainment scene create the perfect backdrop for an event that connects industries, fosters talent, and unites communities.
                            </p>
                            <p className="list">
                                1. Catalyst for Tourism Growth <br/>
                                2. Expanding Entertainment Scene <br/>
                                3. Diverse and Young Audience <br/>
                                4. Cross-Industry Collaborations <br/>
                                5. Global Connectivity <br/>
                                6. Robust and Growing Economy
                            </p>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="OurTeam" title="Our Team">
                    <div className="content">
                        <div className="imageWrapper">
                            <Image src={tab3} alt="Event"></Image>
                        </div>
                        <div className="about">
                            <h2>Our Team</h2>
                            <p>
                                We are a group of accomplished culture enthusiasts with over 60 years of collective experience between the top 500 companies, hospitality, event and music production industries, dedicated to enabling connections through the power of music and its meaningful, encompassing stories.
                            </p>
                            <p className="list">
                                Karen Cárdenas, Strategy <br/>
                                Rodrigo Amezcua, Creative & Audience Experience <br/>
                                Roberto Pinzón, Operations & Logistics <br/>
                                Alejandro Lozano, Talent & Music Production <br/>
                            </p>
                            <a href="https://dist8.com/" target="_blank" rel="noopener noreferrer">
                            <button className="cta-btn">See more</button>
                            </a>
                        </div>
                    </div>
                </Tab>

            </Tabs>

        </div>

    );
};

export default About;