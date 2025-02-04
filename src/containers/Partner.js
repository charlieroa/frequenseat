import Image from "next/image";

import img1 from "@/assets/img/partner/Brand_Experiences.png"
import img2 from "@/assets/img/partner/Host_Venue_Session.png"
import img3 from "@/assets/img/partner/Elevate_Ad_Exposure.png"

const Partner = () => {

    return (
        <div className="partner-wrapper">
            <div className="partner-heading">
                <h1>Partner with Us</h1>
                <p>Associating with Frequent Seat aligns brands with inclusivity and innovation, appealing to the diverse and growing demographic that values authenticity and cultural resonance.</p>
            </div>

            <div className="cards-wrapper">
            
                <div className="partner-item">
                    <Image src={img1} alt="Brand Experiences"/>

                    <div className="content">
                        <p className="title">Brand Experiences</p>
                        <p className="description">Design creative on-site activations and brand immersion zones, integrated into Frequent Seat’s themes, allowing companies to showcase products and services in innovative ways.</p>
                    </div>
                </div>

                <div className="partner-item">
                    <Image src={img2} alt="Brand Experiences"/>

                    <div className="content">
                        <p className="title">Host a Venue or a Session</p>
                        <p className="description">Enhance your brand's visibility and credibility with both attendees and the general public. Position your brand as a leader by connecting your brand story with the power of music and the stories it inspires.</p>
                    </div>
                </div>

                <div className="partner-item">
                    <Image src={img3} alt="Brand Experiences"/>

                    <div className="content">
                        <p className="title">Elevate Ad Exposure</p>
                        <p className="description">Be part of the amplification of Frequent Seat in outdoor and digital advertising, including your brand in website, podcast, and live performances.</p>
                    </div>
                </div>


            </div>

            <button className="cta-btn">Amplify your Impact</button>
        </div>

    );
};

export default Partner;