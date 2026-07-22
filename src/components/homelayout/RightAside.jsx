import Find from "../FInd";
import Photo from "../Photo";
import SocalLogin from "./SocalLogin";


const RightAside = () => {
    return (
        <div className="space-y-8">
            <SocalLogin></SocalLogin>
            <Find></Find>
            <Photo></Photo>
            
            
        </div>
    );
};

export default RightAside;