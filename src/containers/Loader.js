import { Player } from "@lottiefiles/react-lottie-player";
import lottie from "@/assets/lotties/Frequent_Logo.json"

const Loader = ({showLLoader}) => {

    return (

        <div className="loader-wrapper">
        
            <div className="bg-animation"></div>

            <div className="lottieWrapper">
                {
                    showLLoader ?
                        <Player
                            autoplay={true}
                            keepLastFrame={true}
                            src={lottie}
                            speed={1}
                        />
                        :
                        null
                }

            </div>
        </div>

    );
};

export default Loader;