
import { NavLink } from 'react-router';
import userIcon from  "../assets/user.png";
import { Link } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { use } from 'react';

const Navbar = () => {
    
    const {user,logOut} = use(AuthContext);
    const handleLogOut = (e) =>{
        console.log("user trying to LogOut")
        logOut()
         .then(() =>{
            alert("You Logged Out successfully")
         })
         .catch((error) =>{
            console.log(error)
         });
    };
    return (
        <div className='flex justify-between items-center'>
            <div className=''> {user && user.email}</div>
            <div className='nav flex gap-5'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/Career">Career</NavLink>
            </div>
            <div className='login-btn flex gap-5'>
            <img src={userIcon} alt='' />
            {user ? (<button onClick={handleLogOut} className='btn btn-primary  px-10 ' >
                    LogOut
            </button>):(<Link to="/auth/login" className='btn btn-primary  px-10 '>
            Login</Link>
            )};
                
            </div>
        </div>
    );
};

export default Navbar;