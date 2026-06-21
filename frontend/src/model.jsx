import { useEffect, useState } from "react";
import { Users, UserPlus } from "lucide-react";
import api from "../src/services/api";

function Modal({ title, children, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-6 w-[600px] max-w-[95vw]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-semibold">{title}</h2>

          <button onClick={onClose}>✕</button>
        </div>

        {children}
      </div>
    </div>
  );
}

function CustomerForm({ onSave, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  });

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <input
        className="border rounded-lg p-3"
        placeholder="Customer Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="border rounded-lg p-3"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="border rounded-lg p-3"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <input
        className="border rounded-lg p-3"
        placeholder="City"
        value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
      />

      <div className="col-span-2 flex justify-end gap-3 mt-4">
        <button className="border px-4 py-2 rounded-lg" onClick={onClose}>
          Cancel
        </button>

        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          onClick={handleSubmit}
        >
          Save Customer
        </button>
      </div>
    </div>
  );
}

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await api.get("/customers/");
      setCustomers(response.data);
    } catch (error) {
      console.error(error);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCustomer = async (customerData) => {
    try {
      await api.post("/customers/", customerData);

      setModalOpen(false);

      fetchCustomers();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <div>Loading Customers...</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* HEADER */}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Customer Management</h1>

          <p className="text-gray-500">Manage and monitor customers</p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg"
        >
          + Add Customer
        </button>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center gap-2 mb-2">
            <Users className="text-blue-500" />
            <span>Total Customers</span>
          </div>

          <h2 className="text-3xl font-bold text-blue-600">
            {customers.length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center gap-2 mb-2">
            <UserPlus className="text-green-500" />
            <span>Cities Covered</span>
          </div>

          <h2 className="text-3xl font-bold text-green-600">
            {new Set(customers.map((c) => c.city)).size}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center gap-2 mb-2">
            <Users className="text-purple-500" />
            <span>Emails Registered</span>
          </div>

          <h2 className="text-3xl font-bold text-purple-600">
            {customers.filter((c) => c.email).length}
          </h2>
        </div>
      </div>

      {/* CUSTOMER TABLE */}

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>

              <th className="px-6 py-4 text-left">Name</th>

              <th className="px-6 py-4 text-left">Email</th>

              <th className="px-6 py-4 text-left">Phone</th>

              <th className="px-6 py-4 text-left">City</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">#{customer.id}</td>

                <td className="px-6 py-4 font-medium">{customer.name}</td>

                <td className="px-6 py-4">{customer.email}</td>

                <td className="px-6 py-4">{customer.phone}</td>

                <td className="px-6 py-4">{customer.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <Modal title="Add Customer" onClose={() => setModalOpen(false)}>
          <CustomerForm
            onSave={handleSaveCustomer}
            onClose={() => setModalOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
}
