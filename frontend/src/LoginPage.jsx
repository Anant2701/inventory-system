import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, User, Activity } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      formData.email === "admin@supportgroup.com" &&
      formData.password === "parkinson@2026"
    ) {
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      localStorage.setItem("isAuthenticated", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Account created successfully!");
    setIsRegister(false);
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");

    if (savedEmail) {
      setFormData((prev) => ({ ...prev, email: savedEmail }));
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
      {error && (
        <div className="mb-6 px-6 py-3 bg-red-100 text-red-600 border border-red-300 rounded-lg shadow-sm">
          Invalid credentials
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl border border-gray-200
        rounded-2xl p-8 w-96"
      >
        <div className="p-6 flex items-center gap-2">
          <Activity size={28} className="text-blue-900" />
          <h1 className="text-lg font-bold text-gray-800">
            Welcome to NeuroPredict
          </h1>
        </div>

        {!isRegister ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full pl-10 p-3 rounded-lg border
                border-gray-300 focus:outline-none
                focus:ring-2 focus:ring-blue-400"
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
                className="w-full pl-10 p-3 rounded-lg border
                border-gray-300 focus:outline-none
                focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="accent-blue-600"
                />
                Remember me
              </label>

              <span
                className="text-blue-600 cursor-pointer hover:underline"
                onClick={() => alert("Password reset feature coming soon")}
              >
                Forgot password?
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="w-full py-3 rounded-lg font-medium
              bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Login
            </motion.button>

            <p className="text-center text-sm text-gray-500">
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
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="text"
                name="name"
                placeholder="Name"
                onChange={handleChange}
                className="w-full pl-10 p-3 rounded-lg border border-gray-300"
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-4 text-gray-400" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full pl-10 p-3 rounded-lg border border-gray-300"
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
                className="w-full pl-10 p-3 rounded-lg border border-gray-300"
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
                className="w-full pl-10 p-3 rounded-lg border border-gray-300"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="w-full py-3 rounded-lg font-medium
              bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              Create Account
            </motion.button>

            <p className="text-center text-sm text-gray-500">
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
