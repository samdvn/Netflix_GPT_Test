import React from 'react'
import Header from './Header'
import { Link } from 'react-router-dom'

const Login = () => {
  const [isSignInForm, setIsSignInForm] = React.useState(true)

  const toggleSignIn = () => {
    setIsSignInForm(!isSignInForm);
  }
  return (
    <>
    <Header />
    <div className='absolute'>
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/7ea4545e-42d3-4ebf-82fd-0e1984dc6375/web/IN-en-20260316-TRIFECTA-perspective_789c5633-3949-4708-8e6c-8ddfd22ed696_large.jpg" alt="bg-img"/>
    </div>
    <form className='w-3/12 absolute bg-black p-12 text-white my-36 mx-auto left-0 right-0 rounded-lg bg-opacity-70'>
      <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "Sign Up"}</h1>
       {!isSignInForm && (
        <input type="text" 
         autoComplete='off' placeholder='Username' className='p-3 my-3 w-full bg-gray-700' />
       )}
      <input type="text" 
       autoComplete='off' placeholder='Email Address' className='p-3 my-3 w-full bg-gray-700' />
      <input type="text" placeholder='password' className='p-3 my-3 w-full bg-gray-700'/>
      <button className='text-white bg-red-700 p-4 my-4 w-full rounded'>{isSignInForm ? "Sign In" : "Sign Up"}</button>
      <div className='flex items-center py-4'><input type="checkbox" className='mr-2'/> Remember me</div>
      {isSignInForm ? 
      <div className='py-4 my-4 cursor-pointer'><span className='text-gray-500'>New to Netflix?</span>  <Link onClick={toggleSignIn}>Sign Up Now </Link></div>
      : 
      <div className='py-4 my-4 cursor-pointer'><span className='text-gray-500'>Already have an account?</span>  <Link onClick={toggleSignIn}>Sign In Now </Link></div>
      }
    </form>

    </>
  )
}

export default Login