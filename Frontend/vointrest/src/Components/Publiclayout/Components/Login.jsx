import React from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { Globe, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPOINT } from "../../../utils/constant.js";
import toast from "react-hot-toast";
import { getUser } from "../../../redux/userSlice.js";

const Login = () => {
  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle form submission
  const onSubmit = async (data) => {
    try {
      const res = await axios.post(`${USER_API_ENDPOINT}/login`, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      dispatch(getUser(res?.data?.user));

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/home");
      }

      reset(); // Clear form after successful login
    } catch (error) {
      console.log("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center text-white px-6 py-16 relative"
      style={{
        background: `
          radial-gradient(circle at top right, rgba(140,82,255,0.25) 0%, transparent 40%),
          radial-gradient(circle at bottom left, rgba(140,82,255,0.25) 0%, transparent 40%),
          #0F0715
        `,
      }}
    >
      {/* 🔙 Back Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-[#8C52FF] transition"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back to Home</span>
      </Link>

      <div className="container w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Section: Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight bg-gradient-to-r from-[#8C52FF] to-[#F5F5F5] bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="mt-6 text-gray-400 text-lg">
            Sign in to continue sharing your stories, ideas, and creativity with
            the{" "}
            <span className="text-[#8C52FF] font-semibold">Vointrest</span>{" "}
            community.
          </p>
          <ul className="mt-6 space-y-3 text-gray-300">
            <li>✔ Stay connected with a safe AI-moderated community</li>
            <li>✔ Discover bold journalism & creative voices</li>
            <li>✔ Engage with trending content instantly</li>
          </ul>
        </div>

        {/* Right Section: Signin Form */}
        <div className="w-full bg-[#111111] rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2">Sign In</h2>
          <p className="text-center text-gray-400 mb-6">
            Welcome back! Please sign in to continue
          </p>

          {/* Continue with Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-gray-600 hover:bg-gray-800 transition mb-6"
          >
            <Globe size={22} />
            <span className="font-medium">Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-600"></div>
            <span className="text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-600"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block mb-2 text-sm font-semibold">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
                className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-600 focus:border-[#8C52FF] outline-none transition"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block mb-2 text-sm font-semibold">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-600 focus:border-[#8C52FF] outline-none transition"
              />
              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}

              <div className="text-right mt-2">
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#8C52FF] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 font-bold text-lg rounded-xl transition-transform duration-300 ${
                isSubmitting
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-[#8C52FF] hover:scale-105"
              }`}
            >
              {isSubmitting ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Sign up Redirect */}
          <p className="text-center text-gray-400 mt-6">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-[#8C52FF] font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
