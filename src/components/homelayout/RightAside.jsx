
import Find from "../Find";
import Photo from "../Photo";
import SocalLogin from "./SocalLogin";


const RightAside = () => {
    return (
        <div className="space-y-8">
            <SocalLogin></SocalLogin>
            <Find />
            <Photo />
        </div>
    );
};

export default RightAside;