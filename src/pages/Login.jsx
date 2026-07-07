import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import ProductLoginImge from "../assets/images/ProductLoginImge.avif";
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // Initialize navigation hook

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const { email, password } = data;

    // 1. Retrieve the registered credentials saved during SignUp
    const savedUser = JSON.parse(localStorage.getItem('registeredUser'));

    // 2. Validate against localStorage data OR fallback to your default account
    if (
      (savedUser && email === savedUser.email && password === savedUser.password) ||
      (email === "user@volt.com" && password === "password123")
    ) {
      toast.success("Welcome Back! Login successful.", {
        position: "top-right",
        autoClose: 2000,
      });

      // (Optional) Mark session as authenticated
      localStorage.setItem('isAuthenticated', 'true');

      // 3. Redirect to your homepage after a short delay
      setTimeout(() => {
        navigate('/'); // Change to '/home' if that's your exact route path
      }, 2000);

    } else {
      toast.error("Invalid email or password. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="flex min-h-screen w-screen bg-white dark:bg-gray-950 font-sans">
      <ToastContainer position="top-right" />

      {/* --- LEFT SIDE: Visual Electronics Banner Hero Panel --- */}
      <div className="hidden ml-30 lg:flex lg:w-[45%] xl:w-[40%] bg-[#fff] dark:bg-gray-900 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[80%] h-[60%] bg-[radial-gradient(circle,_rgba(255,78,0,0.15)_0%,_transparent_70%)] filter blur-[50px] pointer-events-none" />
        <div className="text-xl font-black tracking-wider text-white z-10">
          VOLT<span className="text-brand-light">.</span>
        </div>
        <div className="w-full flex flex-col items-center my-auto z-10">
          <div className="relative w-full aspect-square mb-8 xl:mb-12 bg-[#f8f4f4] dark:bg-gray-900 rounded-3xl flex items-center justify-center border border-gray-500 overflow-hidden p-6">
            <img
              src={ProductLoginImge}
              alt="Premium Electronic Gadget"
              className="w-full h-full object-contain rounded-3xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: Authentication Form Control Sheet --- */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 justify-center">
        <div className="flex justify-between lg:justify-end items-center p-6 sm:p-8 w-full lg:hidden">
          <div className="text-lg font-black tracking-wider text-black dark:text-white">
            VOLT<span className="text-brand-light">.</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[480px] px-8 py-4 sm:py-10 rounded-3xl dark:bg-gray-800 bg-[#eae9e9e7]">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-2 text-gray-900 dark:text-white">
            Login
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Input Field */}
            <div>
              <label className="block text-md font-bold uppercase tracking-wider mb-2 text-gray-400">
                Your Email
              </label>
              <input
                type="email"
                placeholder="youremail@gmail.com"
                className={`w-full p-5 border rounded-xl text-md transition-all bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                  errors.email
                    ? "border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30"
                    : "border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light"
                }`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z|a-z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-md mt-1.5 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Input with Visibility Toggle Control */}
            <div>
              <label className="block text-md font-bold uppercase tracking-wider mb-2 text-gray-400">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  className={`w-full p-5 pr-10 border rounded-xl text-md transition-all bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-4 ${
                    errors.password
                      ? "border-red-400 focus:ring-red-100 dark:focus:ring-red-950/30"
                      : "border-gray-200 dark:border-gray-800 focus:ring-brand-light/10 focus:border-brand-light"
                }`}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 cursor-pointer top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1.5 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me Panel */}
            <div className="flex justify-between items-center text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-gray-400 select-none font-medium">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 dark:border-gray-700 text-brand-light focus:ring-brand-light w-4 h-4 transition-all"
                />
                <span className="text-xl">Remember Me</span>
              </label>
              <a href="#forgot" className="text-brand-light dark:text-white text-sm font-bold hover:underline transition-all">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full p-4 cursor-pointer bg-black dark:bg-white text-white dark:text-black rounded-xl font-bold text-xl hover:bg-brand-light dark:hover:bg-brand-light dark:hover:bg-gray-900 dark:hover:text-white transition-all shadow-md"
            >
              Login
            </button>
          </form>

          <div className="text-center my-6 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-full before:h-[1px] before:bg-gray-100 dark:before:bg-gray-800 before:z-0">
            <span className="bg-white dark:bg-gray-900 px-3 text-gray-400 text-md relative z-10 font-bold uppercase tracking-wider">
              Or continue with
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" className="flex-1 cursor-pointer py-2.5 px-4 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm">
              <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-6 h-6" alt="Google" />
              <span className="text-[18px]">Google</span>
            </button>
            <button type="button" className="flex-1 py-2.5 cursor-pointer px-4 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm">
              <svg className="w-6 h-6 text-[#1877F2] fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="text-[18px]">Facebook</span>
            </button>
          </div>

          <div className="mt-10 text-center sm:text-left ml-20">
            <p className="accont-normal text-md text-gray-600 dark:text-gray-400">
              You don't have an account?{' '}
              <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-bold hover:underline transition-all ml-1">
                SignUp
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;