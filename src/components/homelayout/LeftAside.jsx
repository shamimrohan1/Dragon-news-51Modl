import { Suspense } from "react";
import Categiris from "../Categoris/Categiris";


const LeftAside = () => {
    return (
        <div>
          <Suspense fallback={<span className="loading loading-dots loading-md"></span>} >
              <Categiris></Categiris>
          </Suspense>
        </div>
    );
};

export default LeftAside;