import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Student",
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    console.log("Sending Data:", formData);

    try {
      const details = await axios.post( 
        "http://localhost:8000/api/register",
        formData
      );

      console.log("Response:", details.data);

      toast.success("Registration Successful!");

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "Student",
      });

      navigate("/login");
    } catch (err) {
      console.log("Error:", err.response?.data);

      toast.error(
        err.response?.data?.message || "Registration Failed!"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600 p-6">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl shadow-2xl">
        <h2 className="text-4xl font-extrabold text-white text-center mb-2">
          Create Account
        </h2>

        <p className="text-purple-200 text-center mb-8">
          Join the EduPortal community today
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-purple-100 ml-1">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="w-full p-4 mt-1 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300 focus:ring-2 focus:ring-pink-500 outline-none"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-purple-100 ml-1">
              Email
            </label>

            <input
              type="email"
              placeholder="john@example.com"
              className="w-full p-4 mt-1 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300 focus:ring-2 focus:ring-pink-500 outline-none"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-purple-100 ml-1">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full p-4 mt-1 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300 focus:ring-2 focus:ring-pink-500 outline-none"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-purple-100 ml-1">
              Role
            </label>

            <select
              className="w-full p-4 mt-1 bg-indigo-900 border border-white/10 rounded-xl text-white"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-xl"
          >
            Sign Up Now
          </button>
        </form>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Register;