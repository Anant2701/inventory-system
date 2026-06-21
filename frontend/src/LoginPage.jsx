import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, User, Activity } from "lucide-react";
import api from "../src/services/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      setSuccess("Account created successfully! You can now login.");

      setError("");

      // auto switch to login after 2 sec
      setTimeout(() => {
        setIsRegister(false);
        setSuccess("");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (rememberMe) {
        localStorage.setItem("remember_email", formData.email);
      } else {
        localStorage.removeItem("remember_email");
      }

      navigate("/dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
      {error && (
        <div className="mb-4 px-4 py-2 bg-red-100 text-red-600 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
          {success}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl border border-gray-200 rounded-2xl p-8 w-96"
      >
        <div className="p-6 flex items-center gap-2">
          <Activity size={28} className="text-blue-900" />
          <h1 className="text-lg font-bold text-gray-800">
            Welcome to InventoryPro
          </h1>
        </div>

        {/* LOGIN */}
        {!isRegister ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full pl-10 p-3 rounded-lg border"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full pl-10 p-3 rounded-lg border"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                Remember me
              </label>

              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => alert("Reset coming soon")}
              >
                Forgot password?
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg"
            >
              Login
            </motion.button>

            <p className="text-center text-sm">
              Don't have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => setIsRegister(true)}
              >
                Sign up
              </span>
            </p>
          </form>
        ) : (
          /* REGISTER */
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                name="name"
                placeholder="Name"
                onChange={handleChange}
                className="w-full pl-10 p-3 border rounded-lg"
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full pl-10 p-3 border rounded-lg"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full pl-10 p-3 border rounded-lg"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={handleChange}
                className="w-full pl-10 p-3 border rounded-lg"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              type="submit"
              className="w-full py-3 bg-emerald-600 text-white rounded-lg"
            >
              Create Account
            </motion.button>

            <p className="text-center text-sm">
              Already have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => setIsRegister(false)}
              >
                Login
              </span>
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
