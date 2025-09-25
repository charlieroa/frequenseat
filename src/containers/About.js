import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

import tab1 from "@/assets/img/about/our-gathering.png"
import tab2 from "@/assets/img/about/why-miami.png"
import tab3 from "@/assets/img/about/our-team.png"

const About = ({ data }) => {

    return (
        <div className="about-wrapper" id="about">

            <div className="about-heading">
                <h1 className="wordsUp">{data.title}</h1>
                <p className="gsapSlideInScroll">{data.text}</p>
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
                            <Image src={data.ourPurpose.image.asset.url}
                                alt={data.ourPurpose.image.alt}
                                width={data.ourPurpose.image.asset.width}
                                height={data.ourPurpose.image.asset.height}
                                blurDataURL={data.ourPurpose.image.asset.blur}
                                placeholder="blur"></Image>
                        </div>
                        <div className="about">
                            <h2 className="wordsUp">Our Purpose</h2>

      <p className="gsapSlideInScroll">
        Frequent Seat is a celebration of the profound impact of music and the
        stories that arise when we experience it together. We are a collective
        of culture enthusiasts who aim to inspire thoughtful conversations,
        evoke emotions, and unveil new ways of perceiving our world through music.
      </p>
                             <ul className="purpose-list gsapSlideInScroll">
        <li><strong>YouTube Web Series</strong></li>
        <li><strong>Social Media content</strong></li>
        <li><strong>Live Experiences</strong></li>
      </ul>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="WhyMiami" title="Why Miami">
                    <div className="content">
                        <div className="imageWrapper">
                            <Image src={data.whyMiami.image.asset.url}
                                alt={data.whyMiami.image.alt}
                                width={data.whyMiami.image.asset.width}
                                height={data.whyMiami.image.asset.height}
                                blurDataURL={data.whyMiami.image.asset.blur}
                                placeholder="blur"></Image>
                        </div>
                        <div className="about">
                            <h2>{data.whyMiami.title}</h2>
                            <p>
                                {data.whyMiami.about}
                            </p>
                            <p className="list">
                                {data.whyMiami.list}
                            </p>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="OurTeam" title="Our Team">
                    <div className="content">
                        <div className="imageWrapper">
                            <Image src={data.ourTeam.image.asset.url}
                                alt={data.ourTeam.image.alt}
                                width={data.ourTeam.image.asset.width}
                                height={data.ourTeam.image.asset.height}
                                blurDataURL={data.ourTeam.image.asset.blur}
                                placeholder="blur"></Image>
                        </div>
                        <div className="about">
                            <h2>{data.ourTeam.title}</h2>
                            <p>
                                {data.ourTeam.about}
                            </p>
                            <p className="list">
                                {data.ourTeam.list}
                            </p>
                            <a href={data.ourTeam.button.url} target="_blank" rel="noopener noreferrer">
                                <button className="cta-btn">{data.ourTeam.button.text}</button>
                            </a>
                        </div>
                    </div>
                </Tab>

            </Tabs>

        </div>

    );
};

export default About;