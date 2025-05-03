import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
  const { signInUser} = use(AuthContext)
  const location = useLocation();
  const navigate = useNavigate()
  // console.log(location);
  const [errorMessage, setErrorMessage] = useState("");
  const handleLogin = (e)=>{
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(email, password);
    signInUser(email, password)
    .then(() => {
      alert('Login Successfully');
      navigate(`${location.state ? location.state : "/"}`)
    })
    .catch(error =>{
      setErrorMessage(error.code)
    })

  }
    return (
        <div className='flex justify-center min-h-screen items-center'>
           <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
            <h2 className='font-semibold text-2xl text-center'>Login your Account</h2>
      <form onSubmit={handleLogin} className="card-body">
        <fieldset className="fieldset">
          {/* Email */}
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" required />
          {/* Password */}
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" required/>
          <div><a className="link link-hover">Forgot password?</a></div>
          {
            errorMessage && <p className='text-red-400 text-xs'>{errorMessage}</p>
          }
          <button className="btn btn-neutral mt-4">Login</button>
          <p className='font-semibold text-center pt-5'>Don't Have An account ? <Link className='text-secondary' to='/auth/register'>Register</Link> </p>
        </fieldset>
      </form>
    </div>
        </div>
    );
};

export default Login;