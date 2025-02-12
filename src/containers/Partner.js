import Image from "next/image";

import img1 from "@/assets/img/partner/Brand_Experiences.jpg"
import img2 from "@/assets/img/partner/Host_Venue_Session.jpg"
import img3 from "@/assets/img/partner/Elevate_Ad_Exposure.jpg"

import {
    PrevButton,
    NextButton,
    usePrevNextButtons
} from '../components/EmblaCarouselArrowButtons'
import useEmblaCarousel from 'embla-carousel-react'

const Partner = () => {

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })

    const {
        prevBtnDisabled,
        nextBtnDisabled,
        onPrevButtonClick,
        onNextButtonClick
    } = usePrevNextButtons(emblaApi)

    return (
        <div className="partner-wrapper" id="partner-with-us">
            <div className="partner-heading">
                <h1 className="wordsUp">Partner with Us</h1>
                <p className="gsapSlideInScroll">Associating with Frequent Seat aligns brands with inclusivity and innovation, appealing to the diverse and growing demographic that values authenticity and cultural resonance.</p>
            </div>

            <div className="cards-wrapper">

                <div className="partner-item">
                    <div className="media-wrapper gsapFadeInScroll">
                        <Image src={img1} alt="Brand Experiences" />
                        <video autoPlay loop muted>
                            <source src="/Gradient_1.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="content gsapSlideInScroll">
                        <p className="title">Brand Experiences</p>
                        <p className="description">Design creative on-site activations and brand immersion zones, integrated into Frequent Seat’s themes, allowing companies to showcase products and services in innovative ways.</p>
                    </div>
                </div>

                <div className="partner-item">
                    <div className="media-wrapper gsapFadeInScroll">
                        <Image src={img2} alt="Brand Experiences" />
                        <video autoPlay loop muted>
                            <source src="/Gradient_2.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="content gsapSlideInScroll">
                        <p className="title">Host a Venue or a Session</p>
                        <p className="description">Enhance your brand's visibility and credibility with both attendees and the general public. Position your brand as a leader by connecting your brand story with the power of music and the stories it inspires.</p>
                    </div>
                </div>

                <div className="partner-item">

                    <div className="media-wrapper gsapFadeInScroll">
                        <Image src={img3} alt="Brand Experiences" />
                        <video autoPlay loop muted>
                            <source src="/Gradient_3.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="content gsapSlideInScroll">
                        <p className="title">Elevate Ad Exposure</p>
                        <p className="description">Be part of the amplification of Frequent Seat in outdoor and digital advertising, including your brand in website, podcast, and live performances.</p>
                    </div>
                </div>


            </div>

            <section className="embla">
                <div className="embla__viewport" ref={emblaRef}>
                    <div className="embla__container">

                        <div className='embla__slide'>
                            <div className="partner-item">
                                <div className="media-wrapper gsapFadeInScroll">
                                    <Image src={img1} alt="Brand Experiences" />
                                    <video autoPlay loop muted>
                                        <source src="/Gradient_1.mp4" type="video/mp4" />
                                    </video>
                                </div>

                                <div className="content gsapSlideInScroll">
                                    <p className="title">Brand Experiences</p>
                                    <p className="description">Design creative on-site activations and brand immersion zones, integrated into Frequent Seat’s themes, allowing companies to showcase products and services in innovative ways.</p>
                                </div>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="partner-item">
                                <div className="media-wrapper gsapFadeInScroll">
                                    <Image src={img2} alt="Brand Experiences" />
                                    <video autoPlay loop muted>
                                        <source src="/Gradient_2.mp4" type="video/mp4" />
                                    </video>
                                </div>

                                <div className="content gsapSlideInScroll">
                                    <p className="title">Host a Venue or a Session</p>
                                    <p className="description">Enhance your brand's visibility and credibility with both attendees and the general public. Position your brand as a leader by connecting your brand story with the power of music and the stories it inspires.</p>
                                </div>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="partner-item">

                                <div className="media-wrapper gsapFadeInScroll">
                                    <Image src={img3} alt="Brand Experiences" />
                                    <video autoPlay loop muted>
                                        <source src="/Gradient_3.mp4" type="video/mp4" />
                                    </video>
                                </div>

                                <div className="content gsapSlideInScroll">
                                    <p className="title">Elevate Ad Exposure</p>
                                    <p className="description">Be part of the amplification of Frequent Seat in outdoor and digital advertising, including your brand in website, podcast, and live performances.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="embla__controls">
                    <div className="embla__buttons">
                        <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                        <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
                    </div>

                </div>
            </section>



            <button className="cta-btn gsapSlideInScroll scrolltoContact">Amplify your Impact</button>
        </div>

    );
};

export default Partner;