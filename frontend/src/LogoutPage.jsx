import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove login session
    localStorage.removeItem("isAuthenticated");

    // Redirect after 2 seconds
    const timer = setTimeout(() => {
      navigate("/");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-10 text-center w-96">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Logging Out</h2>

        <p className="text-gray-600 mb-6">
          You are being securely logged out of the system.
        </p>

        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>

        <p className="text-sm text-gray-500">Redirecting to login page...</p>
      </div>
    </div>
  );
}
