import { useEffect, useState } from "react";
import { ShoppingCart, CheckCircle, Trash2 } from "lucide-react";
import api from "../src/services/api";
import { toast } from "react-toastify";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [orderForm, setOrderForm] = useState({
    customer_id: "",
    product_id: "",
    quantity: 1,
  });

  useEffect(() => {
    fetchCustomers();
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openDeleteDialog = (id) => {
    setSelectedOrderId(id);
    setDeleteDialogOpen(true);
  };

  const handleCreateOrder = async () => {
    try {
      await api.post("/orders/", orderForm);

      toast.success("Order created successfully!");

      fetchOrders();
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Something went wrong");
    } finally {
      setCreateModalOpen(false);

      setOrderForm({
        customer_id: "",
        product_id: "",
        quantity: 1,
      });
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await api.delete(`/orders/${selectedOrderId}`);

      toast.success("Order deleted");

      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to delete order");
    } finally {
      setDeleteDialogOpen(false);
      setSelectedOrderId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setSelectedOrderId(null);
  };

  const completedOrders = orders.filter((o) => o.status === "Completed").length;

  if (loading) {
    return <div>Loading Orders...</div>;
  }

  {
    error && (
      <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700">{error}</div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* HEADER */}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Orders Management
          </h1>

          <p className="text-gray-500 mt-1">
            Track, manage and monitor customer orders
          </p>
        </div>

        <button
          onClick={() => setCreateModalOpen(true)}
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg"
        >
          + Create Order
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <ShoppingCart className="text-indigo-600" />
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Orders</p>

            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-xl">
            <CheckCircle className="text-green-600" />
          </div>

          <div>
            <p className="text-sm text-gray-500">Completed Orders</p>

            <p className="text-2xl font-bold text-gray-900">
              {completedOrders}
            </p>
          </div>
        </div>
      </div>

      {/* TABLE */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Recent Orders</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-gray-600 text-sm">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium">#{order.id}</td>

                  <td className="px-6 py-4">{order.customer_name}</td>

                  <td className="px-6 py-4">{order.product_name}</td>

                  <td className="px-6 py-4 font-semibold">
                    ₹{order.total_amount.toLocaleString()}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium
                        ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : ""
                        }
                        ${
                          order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : ""
                        }
                        ${
                          order.status === "Processing"
                            ? "bg-blue-100 text-blue-700"
                            : ""
                        }
                        ${
                          order.status === "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : ""
                        }
                      `}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <Trash2
                      className="cursor-pointer text-red-500 hover:text-red-700"
                      size={18}
                      onClick={() => openDeleteDialog(order.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DELETE MODAL */}

      {deleteDialogOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-xl">
            <h2 className="text-lg font-semibold mb-3">Delete Order</h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this order?
            </p>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                onClick={handleCancelDelete}
              >
                Cancel
              </button>

              <button
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={handleConfirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {createModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-[500px]">
            <h2 className="text-xl font-semibold mb-5">Create New Order</h2>

            {/* Customer */}

            <select
              className="w-full border rounded-lg p-3 mb-4"
              value={orderForm.customer_id}
              onChange={(e) =>
                setOrderForm({
                  ...orderForm,
                  customer_id: e.target.value,
                })
              }
            >
              <option value="">Select Customer</option>

              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>

            {/* Product */}

            <select
              className="w-full border rounded-lg p-3 mb-4"
              value={orderForm.product_id}
              onChange={(e) =>
                setOrderForm({
                  ...orderForm,
                  product_id: e.target.value,
                })
              }
            >
              <option value="">Select Product</option>

              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>

            {/* Quantity */}

            <input
              type="number"
              min="1"
              className="w-full border rounded-lg p-3 mb-4"
              placeholder="Quantity"
              value={orderForm.quantity}
              onChange={(e) =>
                setOrderForm({
                  ...orderForm,
                  quantity: e.target.value,
                })
              }
            />

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg"
                onClick={() => setCreateModalOpen(false)}
              >
                Cancel
              </button>

              <button
                onClick={handleCreateOrder}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Create Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
