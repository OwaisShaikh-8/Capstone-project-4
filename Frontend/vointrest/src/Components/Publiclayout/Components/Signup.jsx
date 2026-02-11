import React from "react";
import { useForm } from "react-hook-form";
import { Globe, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPOINT } from "../../../utils/constant.js";
import toast from "react-hot-toast";

const Signup = () => {
  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");
  const navigate = useNavigate();

  // Handle form submission
  const onSubmit = async (data) => {
    try {
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }

      reset(); // Clear form
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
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
      {/* 🔙 Back to Home Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-[#8C52FF] transition"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back to Home</span>
      </Link>

      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Section */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight bg-gradient-to-r from-[#8C52FF] to-[#F5F5F5] bg-clip-text text-transparent">
            Speak Freely, Create Boldly
          </h1>
          <p className="mt-6 text-gray-400 text-lg">
            Vointrest is a next-generation platform that empowers you to share
            news, ideas, and creativity in a safe, AI-moderated community.
            <br />
            <span className="text-[#8C52FF] font-semibold">
              Your voice matters here.
            </span>
          </p>
          <ul className="mt-6 space-y-3 text-gray-300">
            <li>✔ AI-Moderated Safe Community</li>
            <li>✔ Share News, Images & Videos</li>
            <li>✔ Engage with a Bold Community</li>
          </ul>
        </div>

        {/* Right Section: Signup Form */}
        <div className="w-full bg-[#111111] rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2">Create Account</h2>
          <p className="text-center text-gray-400 mb-6">
            Join Vointrest and start your journey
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
            {/* Full Name */}
            <div>
              <label className="block mb-2 text-sm font-semibold">Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                {...register("name", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
                className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-600 focus:border-[#8C52FF] outline-none transition"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Username */}
            <div>
              <label className="block mb-2 text-sm font-semibold">Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message: "Username must be at least 3 characters",
                  },
                })}
                className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-600 focus:border-[#8C52FF] outline-none transition"
              />
              {errors.username && (
                <p className="text-red-400 text-sm mt-1">{errors.username.message}</p>
              )}
            </div>

            {/* Email */}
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
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-semibold">Password</label>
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
                <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-2 text-sm font-semibold">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-600 focus:border-[#8C52FF] outline-none transition"
              />
              {errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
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
              {isSubmitting ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          {/* Terms & Privacy */}
          <p className="text-center text-xs text-gray-500 mt-4">
            By signing up, you agree to our{" "}
            <Link to="/terms" className="text-[#8C52FF] hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-[#8C52FF] hover:underline">
              Privacy Policy
            </Link>.
          </p>

          {/* Already have account */}
          <p className="text-center text-gray-400 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#8C52FF] font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
