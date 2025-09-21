import InputField from "./InputField";
import Button from "./Button";
import logo from "../assets/images/logo_img.png";
import original_bg from "../assets/images/original_bg.jpg";

export default function Card() {
  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-black px-4 py-4 md:py-0">
      <div className="flex flex-col md:flex-row w-full max-w-[1050px] min-h-[90vh] rounded-[20px] md:rounded-[40px] overflow-hidden border border-white/50">
        
        {/* Left Section */}
        <div className="relative w-full md:w-1/2 h-[250px] md:h-auto flex items-center justify-center">
          <img
            src={original_bg}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover"
          />

           {/* Text Content */}
          <div className="relative z-20 p-6 md:p-10 flex flex-col justify-between h-full w-full text-white">
            {/* Top Quote */}
            <div className="flex items-center gap-3">
              <p className="uppercase text-xs tracking-[0.3em] font-light text-white/70">
                A Wise Quote
              </p>
              <div className="h-px w-16 md:w-32 bg-white/35" />
            </div>

            {/* Bottom Quote */}
            <div className="mt-auto">
              <h1 className="text-[2rem] md:text-[2.8rem] leading-snug font-playfair font-medium mb-2 md:mb-4">
                Get <br />
                Everything <br />
                You Want
              </h1>
              <p className="text-xs md:text-sm font-light max-w-sm leading-relaxed text-white/85">
                You can get everything you want if you work hard, trust the
                process, and stick to the plan.
              </p>
            </div>
          </div>
        </div>

        {/* Right Section (Form) */}
        <div className="w-full md:w-1/2 bg-white p-4 md:p-4 rounded-b-[20px] md:rounded-r-[40px] md:rounded-bl-none flex flex-col justify-between">
          
          {/* Logo and Branding - now responsive in size */}
          <div className="flex justify-center mb-6 md:mb-0">
            <div className="flex items-center">
              <img
                src={logo}
                alt="Cogie"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"
              />
              <span className="text-black/90 text-sm sm:text-base md:text-lg font-bold">
                Cogie
              </span>
            </div>
          </div>

          {/* Form Content */}
          <div className="flex flex-col items-center w-full max-w-sm mx-auto">
            <h2 className="text-3xl md:text-4xl font-playfair font-semibold mb-2 text-center">
              Welcome Back
            </h2>
            <p className="text-sm text-gray-600 mb-6 md:mb-8 text-center px-2">
              Enter your email and password to access your account
            </p>

            {/* Form Fields */}
            <div className="w-full">
              <InputField
                label="Email"
                type="email"
                placeholder="Enter your email"
              />
              <InputField
                label="Password"
                type="password"
                placeholder="Enter your password"
                isPassword={true}
              />

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm mt-2 mb-6 text-gray-500 gap-2 sm:gap-0">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2 rounded-sm" />
                  Remember me
                </label>
                <a
                  href="#"
                  className="hover:text-black hover:underline text-left sm:text-right"
                >
                  Forgot Password
                </a>
              </div>

              <Button primary text="Sign In" />
              <Button google text="Sign in with Google" />
            </div>
          </div>

          {/* Sign-up  */}
          <p className="text-xs sm:text-sm text-gray-600 mt-6 text-center px-2">
            Don't have an account?{" "}
            <a
              href="#"
              className="font-semibold text-black hover:underline"
            >
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}