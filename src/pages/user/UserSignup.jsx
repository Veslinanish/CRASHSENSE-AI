import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  HeartPulse,
} from "lucide-react";

export default function UserSignup() {
  const navigate = useNavigate();

  const fields = [
    {
      icon: <User size={18} className="text-gray-400" />,
      placeholder: "Full Name",
    },
    {
      icon: <Mail size={18} className="text-gray-400" />,
      placeholder: "Email",
    },
    {
      icon: <Phone size={18} className="text-gray-400" />,
      placeholder: "Phone Number",
    },
    {
      icon: <HeartPulse size={18} className="text-gray-400" />,
      placeholder: "Blood Group",
    },
    {
      icon: <Lock size={18} className="text-gray-400" />,
      placeholder: "Password",
      type: "password",
    },
  ];

  return (
    <div className="min-h-screen bg-[#081028] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-[#111827] p-8 rounded-3xl">
        <h1 className="text-white text-3xl font-bold text-center">
          User Signup
        </h1>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Create your CRASH SENSE account
        </p>

        {fields.map((field, index) => (
          <div key={index} className="mb-5">
            <div className="bg-[#1e293b] rounded-xl px-4 py-3 flex items-center">
              {field.icon}

              <input
                type={field.type || "text"}
                placeholder={field.placeholder}
                className="bg-transparent outline-none text-white ml-3 w-full"
              />
            </div>
          </div>
        ))}

        <button
          onClick={() => navigate("/user/dashboard")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Signup
        </button>

        <p className="text-gray-400 text-center mt-6">
          Already have an account?{" "}
          <Link to="/user/login" className="text-blue-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}