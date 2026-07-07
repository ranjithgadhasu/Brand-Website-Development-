import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import SginupImg from "../assets/images/SginupImg.avif";
import 'react-toastify/dist/ReactToastify.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password");

  const onSubmit = (data) => {
    const newUser = {
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      password: data.password 
    };

    localStorage.setItem('registeredUser', JSON.stringify(newUser));

    toast.success('Account created successfully! Redirecting to Log In...', {
      position: "top-right",
      autoClose: 2000,
    });

    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  const onError = (errors) => {
    toast.error('Please fill out all required fields properly.', {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return (
    <div className="flex min-h-screen w-full bg-white dark:bg-gray-950 font-sans overflow-x-hidden">
      <ToastContainer position="top-right" />
      {/* --- LEFT SIDE: Visual Electronics Banner Hero Panel --- */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[45%] bg-gray-50 dark:bg-gray-900 p-8 xl:p-12 flex-col justify-between relative overflow-hidden border-r border-gray-100 dark:border-gray-800">
        <div className="absolute top-[20%] left-[10%] w-[80%] h-[60%] bg-[radial-gradient(circle,_rgba(255,78,0,0.1)_0%,_transparent_70%)] filter blur-[50px] pointer-events-none" />
        
        <div className="w-full flex flex-col items-center my-auto z-10">
          <div className="relative w-full aspect-square h-full xl:max-w-[760px] bg-white dark:bg-gray-950 rounded-3xl flex items-center justify-center border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden p-8">
            <img 
              src={SginupImg} 
              alt="Premium Electronic Gadget" 
              className="w-full h-full object-contain rounded-3xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: Authentication Form Control Sheet --- */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 justify-center py-8 lg:py-4">
        <div className="flex justify-start items-center px-6 sm:px-12 w-full lg:hidden mb-4">
          <div className="text-xl font-black tracking-wider text-black dark:text-white">
            VOLT<span className="text-brand-light">.</span>
          </div>
        </div>
        
        <div className="mx-auto w-full max-w-[580px] px-6 py-8 sm:px-8 rounded-3xl dark:bg-gray-800 bg-[#eae9e9e7]">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-8 text-gray-900 dark:text-white text-left">
            Create Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-md font-bold uppercase tracking-wider mb-2 text-gray-400">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className={`w-full p-4 border rounded-xl text-xl transition-all bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                  errors.name ? 'border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30' : 'border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light'
                }`}
                {...register('name', { required: 'Full name is required' })}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.name.message}</p>}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-md font-bold uppercase tracking-wider mb-2 text-gray-400">Your Email</label>
              <input 
                type="email" 
                placeholder="youremail@gmail.com" 
                className={`w-full p-4 border rounded-xl text-xl transition-all bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                  errors.email ? 'border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30' : 'border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light'
                }`}
                {...register('email', { 
                  required: 'Email is required',
                  pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z|a-z]{2,}$/i, message: 'Invalid email address' }
                })}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.email.message}</p>}
            </div>

            {/* Mobile Number Field */}
            <div>
              <label className="block text-md font-bold uppercase tracking-wider mb-2 text-gray-400">Mobile Number</label>
              <input 
                type="tel" 
                placeholder="1234567890" 
                className={`w-full p-4 border rounded-xl text-base transition-all bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                  errors.mobile ? 'border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30' : 'border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light'
                }`}
                {...register('mobile', { 
                  required: 'Mobile number is required',
                  pattern: { value: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit mobile number' }
                })}
              />
              {errors.mobile && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.mobile.message}</p>}
            </div>

            {/* Password Input Field with Regex Pattern Validation */}
            <div>
              <label className="block text-md font-bold uppercase tracking-wider mb-2 text-gray-400">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••••••" 
                  className={`w-full p-4 pr-12 border rounded-xl text-xl transition-all cursor-pointer bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                    errors.password ? 'border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30' : 'border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light'
                  }`}
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                      message: 'Must include at least one uppercase letter, one lowercase letter, and one number'
                    }
                  })}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <svg className="w-5.5 h-5.5 cursor-pointer" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                  ) : (
                    <svg className="w-5.5 h-5.5 cursor-pointer" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1.5 font-medium">{errors.password.message}</p>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Confirm Password</label>
              <div className="relative">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="••••••••••••" 
                  className={`w-full p-4 pr-12 border rounded-xl text-xl transition-all bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                    errors.confirmPassword ? 'border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30' : 'border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light'
                  }`}
                  {...register('confirmPassword', { 
                    required: 'Please confirm your password',
                    validate: value => value === passwordValue || 'Passwords do not match'
                  })}
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors focus:outline-none"
                >
                  {showConfirmPassword ? (
                    <svg className="w-5.5 h-5.5 cursor-pointer" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                  ) : (
                    <svg className="w-5.5 h-5.5 cursor-pointer" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  )}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-md mt-1.5 font-medium">{errors.confirmPassword.message}</p>}
            </div>

            {/* Terms Checkbox Row */}
            <div className="flex flex-col gap-1 pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer text-md text-gray-600 dark:text-gray-400 select-none font-medium">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 dark:border-gray-700 text-brand-light focus:ring-brand-light w-4.5 h-4.5 mt-0.5 transition-all"
                  {...register('terms', { required: 'You must accept the terms' })}
                /> 
                <span>I agree to the Terms of Service & Privacy Policy</span>
              </label>
              {errors.terms && <p className="text-red-500 text-xs font-medium">{errors.terms.message}</p>}
            </div>

            <button type="submit" className="w-full p-4 bg-black dark:bg-white text-white dark:text-black rounded-xl font-bold text-base cursor-pointer hover:bg-brand-light dark:hover:bg-brand-light dark:hover:text-white transition-all shadow-md dark:hover:bg-gray-900">
              SignUp
            </button>
          </form>

          {/* Already Registered Navigation */}
          <div className="mt-8 text-center">
            <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">
              Already registered?{' '}
              <Link to="/login" className="text-blue-600 dark:text-blue-400 font-bold hover:underline ml-1">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;