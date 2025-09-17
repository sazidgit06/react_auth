import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React, { useState } from 'react'
import { FcGoogle } from "react-icons/fc";
import { auth } from '../../Firebase/firebase.init';


const Login = () => {

  const provider = new GoogleAuthProvider();
  const [user, setUser] = useState();

  const handleGoogleSignIn = () => {
    console.log('clicked');
    signInWithPopup(auth, provider) 
    .then(result => {
      console.log(result.user);
      setUser(result.user);
    })
    .catch(error => {
      console.log(error)
    })
  }

  return (
    <div>
      <div className='text-center mt-4'>
        <h2 className='text-4xl font-medium mb-4'>This is login page</h2>
        <button onClick={handleGoogleSignIn} className='btn btn-outline rounded-2xl w-60'>
          <FcGoogle className='w-6 h-6' />
          Sign in with google</button>
          {
            user && <div>
              <h2>{user.displayName}</h2>
              <p>{user.email}</p>
            </div>
          }
      </div>
    
    </div>
  )
}

export default Login
