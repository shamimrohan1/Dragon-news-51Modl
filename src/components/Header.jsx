
import { format } from "date-fns";
import logo from "../assets/logo.png";
const Header = () => {
    return (
        <div className="flex justify-center flex-col items-center gap-3">
            <img className="w-[350px] pt-4" src={logo} alt="" />
            <p>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), "EEEE , MMMM dd, yyyy",)}</p>
        </div>
    );
};

export default Header;