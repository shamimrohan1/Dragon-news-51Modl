
import swimmingImg from "../assets/swimming.png"
import classImage from "../assets/class.png";
import playImage from "../assets/Playground.png"


const Photo = () => {
    return (
        <div>
            <h2 className="font-bold mb-5">QZone</h2>

            <div>
                <img src={swimmingImg} alt="" />
                <img src={classImage} alt="" />
                <img src={playImage} alt="" />
            </div>

        </div>
    );
};

export default Photo;