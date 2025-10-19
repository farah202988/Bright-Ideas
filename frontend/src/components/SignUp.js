import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulaire d'inscription soumis !");
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 font-sans bg-cover bg-center"
      style={{ backgroundImage: `url('bright-ideas-bg.jpg')` }}
    >
      <div className="w-full max-w-6xl flex h-[650px] bg-white/10 rounded-3xl shadow-2xl overflow-hidden backdrop-filter backdrop-blur-sm border border-white/20">
        
        <div className="relative hidden lg:flex w-1/2 items-end p-12 text-white">
          <div className="relative z-10 w-full max-w-md p-8 rounded-3xl backdrop-blur-sm bg-black/40 border border-white/20">
            <p className="text-sm uppercase tracking-widest text-gray-300 mb-8">BRIGHT IDEAS</p>
            <h1 className="font-serif text-5xl text-white leading-tight">
              Where ideas<br />meet innovation.
            </h1>
            <p className="text-gray-200 text-lg mt-6">
              Share your creativity, connect with innovators, and bring your bright ideas to life.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 bg-white">
          <div className="w-full max-w-md">
            
            <div className="text-right mb-6">
              <span className="font-semibold text-lg text-gray-700">logo</span>
            </div>

            <h2 className="font-serif text-4xl mb-3 text-gray-900">Create an Account</h2>
            <p className="text-gray-500 mb-6">
              Enter your personal details to get started
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-gray-600">Nom</label>
                <input 
                  id="name"
                  type="text" 
                  placeholder="Enter your full name" 
                  required 
                  className="w-full p-2 bg-transparent border-b-2 border-gray-200 focus:outline-none focus:border-gray-800 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="alias" className="text-sm font-semibold text-gray-600">Alias</label>
                <input 
                  id="alias"
                  type="text" 
                  placeholder="Enter a username" 
                  required 
                  className="w-full p-2 bg-transparent border-b-2 border-gray-200 focus:outline-none focus:border-gray-800 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="password" className="text-sm font-semibold text-gray-600">Password</label>
                <div className="relative">
                  <input 
                    id="password"
                    type={showPassword ? "text" : "password"} 
                    placeholder="Enter your password" 
                    required 
                    className="w-full p-2 pr-10 bg-transparent border-b-2 border-gray-200 focus:outline-none focus:border-gray-800 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirm-password" className="text-sm font-semibold text-gray-600">Confirm Password</label>
                <div className="relative">
                  <input 
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="Confirm your password" 
                    required 
                    className="w-full p-2 pr-10 bg-transparent border-b-2 border-gray-200 focus:outline-none focus:border-gray-800 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-colors mt-6"
              >
                Sign Up
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account? 
              <Link to="/signin" className="text-gray-800 hover:underline font-semibold ml-1">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

