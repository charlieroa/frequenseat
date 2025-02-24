import CountUp from 'react-countup';

import {
    PrevButton,
    NextButton,
    usePrevNextButtons
} from '../components/EmblaCarouselArrowButtons'
import useEmblaCarousel from 'embla-carousel-react'

const Numbers = ({ data }) => {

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
                <h1 className="wordsUp">{data.title}</h1>
                <p className="gsapSlideInScroll">{data.text}</p>
            </div>

            <div className="counters-wrapper gsapSlideInScroll">
                <div className="number-item">
                    <h2 className="number">
                        <CountUp duration={4} start={0} end={data.firstStatistics.number} decimal="," enableScrollSpy={true} scrollSpyOnce={true}>

                            {({ countUpRef }) => (

                                <span ref={countUpRef} />

                            )}
                        </CountUp>
                    </h2>
                    <p className="description">{data.firstStatistics.about}</p>
                </div>

                <div className="number-item">
                    <h2 className="number">

                        <CountUp duration={4} start={0} end={data.secondStatistics.number} decimal="," prefix="+" enableScrollSpy={true} scrollSpyOnce={true}>
                            {({ countUpRef }) => (

                                <span ref={countUpRef} />

                            )}
                        </CountUp>
                    </h2>
                    <p className="description">{data.secondStatistics.about}</p>
                </div>

                <div className="number-item">
                    <h2 className="number">

                        <CountUp duration={4} start={0} end={data.thirdStatistics.number} decimal="," prefix="+" suffix=" M" enableScrollSpy={true} scrollSpyOnce={true}>
                            {({ countUpRef }) => (

                                <span ref={countUpRef} />

                            )}
                        </CountUp>

                    </h2>
                    <p className="description">{data.thirdStatistics.about}</p>
                </div>

            </div>

            <section className="embla gsapSlideInScroll">
                <div className="embla__viewport" ref={emblaRef}>
                    <div className="embla__container">

                        <div className='embla__slide'>
                            <div className="number-item">
                                <h2 className="number">
                                    <CountUp duration={4} start={0} end={data.firstStatistics.number} decimal="," enableScrollSpy={true} scrollSpyOnce={true}>

                                        {({ countUpRef }) => (

                                            <span ref={countUpRef} />

                                        )}
                                    </CountUp>
                                </h2>
                                <p className="description">{data.firstStatistics.about}</p>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="number-item">
                                <h2 className="number">

                                    <CountUp duration={4} start={0} end={data.secondStatistics.number} decimal="," prefix="+" enableScrollSpy={true} scrollSpyOnce={true}>
                                        {({ countUpRef }) => (

                                            <span ref={countUpRef} />

                                        )}
                                    </CountUp>
                                </h2>
                                <p className="description">{data.secondStatistics.about}</p>
                            </div>
                        </div>
                        <div className='embla__slide'>
                            <div className="number-item">
                                <h2 className="number">

                                    <CountUp duration={4} start={0} end={data.thirdStatistics.number} decimal="," prefix="+" suffix=" M" enableScrollSpy={true} scrollSpyOnce={true}>
                                        {({ countUpRef }) => (

                                            <span ref={countUpRef} />

                                        )}
                                    </CountUp>

                                </h2>
                                <p className="description">{data.thirdStatistics.about}</p>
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

            <button className="cta-btn gsapSlideInScroll scrolltoPartner">{data.buttonText}</button>
        </div>

    );
};

export default Numbers;