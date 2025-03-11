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

const Partner = ({ data }) => {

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
                <h1 className="wordsUp">{data.title}</h1>
                <p className="gsapSlideInScroll">{data.text}</p>
            </div>

            <div className="cards-wrapper">

                <div className="partner-item">
                    <div className="media-wrapper gsapFadeInScroll">
                        <Image src={data.firstBenefit.image.asset.url}
                            alt={data.firstBenefit.image.alt}
                            width={data.firstBenefit.image.asset.width}
                            height={data.firstBenefit.image.asset.height}
                            blurDataURL={data.firstBenefit.image.asset.blur}
                            placeholder="blur" />
                        <video autoPlay loop muted playsInline>
                            <source src="/Gradient_1.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="content gsapSlideInScroll">
                        <p className="title">{data.firstBenefit.title}</p>
                        <p className="description">{data.firstBenefit.about}</p>
                    </div>
                </div>

                <div className="partner-item">
                    <div className="media-wrapper gsapFadeInScroll">
                        <Image src={data.secondBenefit.image.asset.url}
                            alt={data.secondBenefit.image.alt}
                            width={data.secondBenefit.image.asset.width}
                            height={data.secondBenefit.image.asset.height}
                            blurDataURL={data.secondBenefit.image.asset.blur}
                            placeholder="blur" />
                        <video autoPlay loop muted playsInline>
                            <source src="/Gradient_2.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="content gsapSlideInScroll">
                        <p className="title">{data.secondBenefit.title}</p>
                        <p className="description">{data.secondBenefit.about}</p>
                    </div>
                </div>

                <div className="partner-item">

                    <div className="media-wrapper gsapFadeInScroll">
                        <Image src={data.thirdBenefit.image.asset.url}
                            alt={data.thirdBenefit.image.alt}
                            width={data.thirdBenefit.image.asset.width}
                            height={data.thirdBenefit.image.asset.height}
                            blurDataURL={data.thirdBenefit.image.asset.blur}
                            placeholder="blur" />
                        <video autoPlay loop muted playsInline>
                            <source src="/Gradient_3.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="content gsapSlideInScroll">
                        <p className="title">{data.thirdBenefit.title}</p>
                        <p className="description">{data.thirdBenefit.about}</p>
                    </div>
                </div>


            </div>

            <section className="embla">
                <div className="embla__viewport" ref={emblaRef}>
                    <div className="embla__container">

                        <div className='embla__slide'>
                            <div className="partner-item">
                                <div className="media-wrapper gsapFadeInScroll">
                                    <Image src={data.firstBenefit.image.asset.url}
                                        alt={data.firstBenefit.image.alt}
                                        width={data.firstBenefit.image.asset.width}
                                        height={data.firstBenefit.image.asset.height}
                                        blurDataURL={data.firstBenefit.image.asset.blur}
                                        placeholder="blur" />
                                    <video autoPlay loop muted playsInline>
                                        <source src="/Gradient_1.mp4" type="video/mp4" />
                                    </video>
                                </div>

                                <div className="content gsapSlideInScroll">
                                    <p className="title">{data.firstBenefit.title}</p>
                                    <p className="description">{data.firstBenefit.about}</p>
                                </div>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="partner-item">
                                <div className="media-wrapper gsapFadeInScroll">
                                    <Image src={data.secondBenefit.image.asset.url}
                            alt={data.secondBenefit.image.alt}
                            width={data.secondBenefit.image.asset.width}
                            height={data.secondBenefit.image.asset.height}
                            blurDataURL={data.secondBenefit.image.asset.blur}
                            placeholder="blur" />
                                    <video autoPlay loop muted playsInline>
                                        <source src="/Gradient_2.mp4" type="video/mp4" />
                                    </video>
                                </div>

                                <div className="content gsapSlideInScroll">
                                    <p className="title">{data.secondBenefit.title}</p>
                                    <p className="description">{data.secondBenefit.about}</p>
                                </div>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="partner-item">

                                <div className="media-wrapper gsapFadeInScroll">
                                    <Image src={data.thirdBenefit.image.asset.url}
                            alt={data.thirdBenefit.image.alt}
                            width={data.thirdBenefit.image.asset.width}
                            height={data.thirdBenefit.image.asset.height}
                            blurDataURL={data.thirdBenefit.image.asset.blur}
                            placeholder="blur" />
                                    <video autoPlay loop muted playsInline>
                                        <source src="/Gradient_3.mp4" type="video/mp4" />
                                    </video>
                                </div>

                                <div className="content gsapSlideInScroll">
                                    <p className="title">{data.thirdBenefit.title}</p>
                                    <p className="description">{data.thirdBenefit.about}</p>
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



            <button className="cta-btn gsapSlideInScroll scrolltoContact">{data.buttonText}</button>
        </div>

    );
};

export default Partner;