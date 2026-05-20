import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

export default function UserLogin() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#081028] flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-[#111827] p-8 rounded-3xl">
        <h1 className="text-white text-3xl font-bold text-center">
          User Login
        </h1>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Login to continue
        </p>

        {/* Email */}
        <div className="mb-5">
          <label className="text-gray-300 text-sm">Email</label>

          <div className="bg-[#1e293b] rounded-xl px-4 py-3 flex items-center mt-2">
            <Mail size={18} className="text-gray-400" />

            <input
              type="email"
              placeholder="Enter email"
              className="bg-transparent outline-none text-white ml-3 w-full"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-gray-300 text-sm">Password</label>

          <div className="bg-[#1e293b] rounded-xl px-4 py-3 flex items-center mt-2">
            <Lock size={18} className="text-gray-400" />

            <input
              type="password"
              placeholder="Enter password"
              className="bg-transparent outline-none text-white ml-3 w-full"
            />
          </div>
        </div>

        <button
          onClick={() => navigate("/user/dashboard")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Login
        </button>

        <p className="text-gray-400 text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/user/signup" className="text-blue-500">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}