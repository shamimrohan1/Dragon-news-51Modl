import { Link } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { use } from "react";


const Login = () => {
    const {signIn} =use(AuthContext)
    const handleLogOut= (e) =>{
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log({email,password});
        signIn(email,password)
        .then((result) =>{
            const user = result.user;
            console.log(user);
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorCode,errorMessage);
        });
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
          className="input" placeholder="Email" />
          {/* password */}
          <label className="label">Password</label>
          <input type="password" 
          name="password"
          className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>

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