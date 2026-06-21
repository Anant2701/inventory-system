 import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  LogOut,
  Boxes,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="h-screen w-72 bg-white border-r border-gray-200 flex flex-col">

      {/* Logo */}

      <div className="p-6 flex items-center gap-3 border-b border-gray-100">
        <div className="p-2 bg-indigo-100 rounded-xl">
          <Boxes size={24} className="text-indigo-600" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-800">
            InventoryPro
          </h1>

         
        </div>
      </div>

      {/* Navigation */}

      <div className="flex flex-col gap-2 px-4 py-6">

        <button
          onClick={() => navigate("/dashboard")}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
          ${
            location.pathname === "/dashboard"
              ? "bg-indigo-50 text-indigo-600 font-semibold"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button
          onClick={() => navigate("/customers")}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
          ${
            location.pathname === "/customers"
              ? "bg-indigo-50 text-indigo-600 font-semibold"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Users size={20} />
          Customers
        </button>

        <button
          onClick={() => navigate("/products")}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
          ${
            location.pathname === "/products"
              ? "bg-indigo-50 text-indigo-600 font-semibold"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Package size={20} />
          Products
        </button>

        <button
          onClick={() => navigate("/orders")}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
          ${
            location.pathname === "/orders"
              ? "bg-indigo-50 text-indigo-600 font-semibold"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <ShoppingCart size={20} />
          Orders
        </button>

      </div>

      {/* Logout */}

      <div className="mt-auto p-4 border-t border-gray-100">

        <button
          onClick={() => navigate("/logout")}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </div>
  );
};

export default Sidebar;