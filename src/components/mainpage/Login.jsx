import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { use, useState } from "react";


const Login = () => {
  // error
  const [error, setError] = useState("");
  const { signIn } = use(AuthContext);
  //loction
  const location = useLocation();
  //navigate
  const navigate = useNavigate();
  console.log(location);

  const handleLogOut = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password });
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        navigate(`${location.state ? location.state : "/"}`)
      })
      .catch((error) => {
        const errorCode = error.message;
        // const errorMassage = error.message;
        // alert(errorCode, errorMassage);
        setError(errorCode);
      });;
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">Login Your account</h2>
        <form onSubmit={handleLogOut} className="card-body">
          <fieldset className="fieldset">

            <label className="label">Email</label>
            <input type="email"
              name="email"
              className="input" 
              placeholder="Email"
              required />
            {/* password */}
            <label className="label">Password</label>
            <input type="password"
              name="password"
              className="input"
               placeholder="Password"
               required />
            <div><a className="link link-hover">Forgot password?</a></div>

            {error && <p className="text-red-400 text-xs"> {error}
              </p>}

            <button className="btn btn-neutral pt-4">Login</button>
            <p>Don't Have An Account?{" "}
              <Link className="text-secondary" to="/auth/register">Register</Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;