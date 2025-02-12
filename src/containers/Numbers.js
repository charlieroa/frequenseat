import CountUp from 'react-countup';

import {
    PrevButton,
    NextButton,
    usePrevNextButtons
} from '../components/EmblaCarouselArrowButtons'
import useEmblaCarousel from 'embla-carousel-react'

const Numbers = () => {

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
    
        const {
            prevBtnDisabled,
            nextBtnDisabled,
            onPrevButtonClick,
            onNextButtonClick
        } = usePrevNextButtons(emblaApi)

    return (
        <div className="numbers-wrapper">
            <div className="numbers-heading">
                <h1 className="wordsUp">Why Frequent Seat?</h1>
                <p className="gsapSlideInScroll">By evolving with the city, we can shape experiences that truly reflect Miami’s vibrant present and future.</p>
            </div>

            <div className="counters-wrapper gsapSlideInScroll">
                <div className="number-item">
                    <h2 className="number">
                        <CountUp duration={4} start={0} end={4500} decimal="," enableScrollSpy={true} scrollSpyOnce={true}>

                            {({ countUpRef }) => (

                                <span ref={countUpRef} />

                            )}
                        </CountUp>
                    </h2>
                    <p className="description">Attendees indoor impacted</p>
                </div>

                <div className="number-item">
                    <h2 className="number">

                        <CountUp duration={4} start={0} end={40000} decimal="," prefix="+" enableScrollSpy={true} scrollSpyOnce={true}>
                            {({ countUpRef }) => (

                                <span ref={countUpRef} />

                            )}
                        </CountUp>
                    </h2>
                    <p className="description">People exposed to outdoor brand experiences</p>
                </div>

                <div className="number-item">
                    <h2 className="number">

                        <CountUp duration={4} start={0} end={40} decimal="," prefix="+" suffix=" M" enableScrollSpy={true} scrollSpyOnce={true}>
                            {({ countUpRef }) => (

                                <span ref={countUpRef} />

                            )}
                        </CountUp>

                    </h2>
                    <p className="description">Social media impressions</p>
                </div>

            </div>

            <section className="embla gsapSlideInScroll">
                <div className="embla__viewport" ref={emblaRef}>
                    <div className="embla__container">

                        <div className='embla__slide'>
                            <div className="number-item">
                                <h2 className="number">
                                    <CountUp duration={4} start={0} end={4500} decimal="," enableScrollSpy={true} scrollSpyOnce={true}>

                                        {({ countUpRef }) => (

                                            <span ref={countUpRef} />

                                        )}
                                    </CountUp>
                                </h2>
                                <p className="description">Attendees indoor impacted</p>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="number-item">
                                <h2 className="number">

                                    <CountUp duration={4} start={0} end={40000} decimal="," prefix="+" enableScrollSpy={true} scrollSpyOnce={true}>
                                        {({ countUpRef }) => (

                                            <span ref={countUpRef} />

                                        )}
                                    </CountUp>
                                </h2>
                                <p className="description">People exposed to outdoor brand experiences</p>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="number-item">
                                <h2 className="number">

                                    <CountUp duration={4} start={0} end={40} decimal="," prefix="+" suffix=" M" enableScrollSpy={true} scrollSpyOnce={true}>
                                        {({ countUpRef }) => (

                                            <span ref={countUpRef} />

                                        )}
                                    </CountUp>

                                </h2>
                                <p className="description">Social media impressions</p>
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

            <button className="cta-btn gsapSlideInScroll scrolltoPartner">Get Involved</button>
        </div>

    );
};

export default Numbers;