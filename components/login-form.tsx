"use client";

import type React from "react";

import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInfoMessage(null);
    if (mode === "signup" && password !== confirmPassword) {
      setInfoMessage("Passwords do not match.");
      return;
    }
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <div className="flex rounded-md bg-[#1f2c52] p-1 mb-6">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setInfoMessage(null);
          }}
          className={`flex-1 py-2 text-sm font-semibold rounded transition-colors ${
            mode === "login"
              ? "bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white"
              : "text-gray-300 hover:text-white"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setInfoMessage(null);
          }}
          className={`flex-1 py-2 text-sm font-semibold rounded transition-colors ${
            mode === "signup"
              ? "bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white"
              : "text-gray-300 hover:text-white"
          }`}
        >
          Sign Up
        </button>
      </div>

      <h1 className="text-3xl font-semibold text-center mb-2">
        {mode === "login" ? "Login" : "Sign Up"}
      </h1>
      <p className="text-center text-gray-300 mb-8">
        {mode === "login"
          ? "Sign in to access your account"
          : "Create a demo account to get started"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-3 px-6 rounded-md text-white ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span className="mr-2">👤</span> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-3 px-6 rounded-md text-white ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span className="mr-2">👤</span> Employer
          </button>
        </div>

        {/* Full Name (Sign Up only) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="services-fullname" className="block mb-2">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="services-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
                required
              />
            </div>
          </div>
        )}

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-2">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {mode === "signup" && (
          <div>
            <label htmlFor="services-confirm-password" className="block mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="services-confirm-password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
                required
              />
            </div>
          </div>
        )}

        {/* Forgot Password */}
        {mode === "login" && (
          <div className="text-right">
            <button
              type="button"
              onClick={() =>
                setInfoMessage("Password reset link sent (demo).")
              }
              className="text-blue-300 hover:text-blue-200 text-sm"
            >
              Forgot Password?
            </button>
          </div>
        )}

        {infoMessage && (
          <p className="text-sm text-yellow-300 text-center">{infoMessage}</p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>

        {/* Sign Up / Login Toggle */}
        <div className="text-center mt-4">
          <p className="text-gray-300">
            {mode === "login"
              ? "Don't have an account? "
              : "Already have an account? "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setInfoMessage(null);
              }}
              className="text-blue-300 hover:text-blue-200 underline"
            >
              {mode === "login" ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
