import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Register = () => {
    const {createUser, setUser, updateUser} = use(AuthContext);
    const [nameError, setNameError] = useState("");
    const navigate = useNavigate()
    const handleRegister = (e)=>{
        e.preventDefault();
        // console.log(e.target);
        const form = e.target;
        const name = form.name.value;
        if(name.length < 5){
          setNameError("Name Should be more than 5 character");
          return;
        }
        else{
          setNameError("");
        }
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        // console.log(name, photo, email, password);
        createUser(email, password)
        .then(result => {
            const user = result.user;
            // console.log(user);
            updateUser({displayName: name, photoUrl: photo})
            .then(()=>{
              setUser({...user, displayName: name, 
                photoURL: photo});
                navigate('/')
            })
            .catch(()=>{
              // console.log(error);
              setUser(user)
            })
            
        })
        .catch(() =>{
            // console.log(error.message);
        })
    }
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Register your Account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Your Name</label>
            <input
            name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />
            {
              nameError && <p className="text-red-400 text-xs">{nameError}</p>
            }
            <label className="label">Photo URL</label>
            <input
            name="photo"
              type="text"
              className="input"
              placeholder="Enter your Photo Url"
              required
            />
            <label className="label">Email</label>
            <input name="email" type="email" className="input" placeholder="Email" required/>
            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" required/>
            <button type="submit" className="btn btn-neutral mt-4">Register</button>
            <p className="font-semibold text-center pt-5">
              Already Have An account ?{" "}
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>{" "}
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
