
import { useState, useEffect } from "react";
import api from "../src/services/api";

function StockBadge({ stockQuantity }) {
  if (stockQuantity === 0)
    return (
      <span className="px-3 py-1 rounded-full text-xs bg-red-100 text-red-600">
        Out of Stock
      </span>
    );

  if (stockQuantity <= 10)
    return (
      <span className="px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-600">
        Low Stock
      </span>
    );

  return (
    <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-600">
      In Stock
    </span>
  );
}

// ============================
// Modal
// ============================

function Modal({ title, children, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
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

// ============================
// Product Form
// ============================

function ProductForm({ onSave, onClose }) {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    stock_quantity: "",
  });

  const handleSubmit = () => {
  if (
    !form.name ||
    !form.sku ||
    !form.price ||
    !form.stock_quantity
  ) {
    alert("Please fill all fields");
    return;
  }

  onSave({
    name: form.name,
    sku: form.sku,
    price: Number(form.price),
    stock_quantity: Number(form.stock_quantity),
  });
};

  return (
    <div className="grid grid-cols-2 gap-4">

      <input
        className="border rounded-lg p-3"
        placeholder="Product Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        className="border rounded-lg p-3"
        placeholder="SKU"
        value={form.sku}
        onChange={(e) =>
          setForm({ ...form, sku: e.target.value })
        }
      />

      <input
        className="border rounded-lg p-3"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <input
        className="border rounded-lg p-3"
        type="number"
        placeholder="Stock Quantity"
        value={form.stock_quantity}
        onChange={(e) =>
          setForm({
            ...form,
            stock_quantity: e.target.value,
          })
        }
      />

      <div className="col-span-2 flex justify-end gap-3 mt-4">
        <button
          className="border px-4 py-2 rounded-lg"
          onClick={onClose}
        >
          Cancel
        </button>

        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          onClick={handleSubmit}
        >
          Save Product
        </button>
      </div>

    </div>
  );
}

// ============================
// Products Page
// ============================

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

 const fetchProducts = async () => {
  try {
    setLoading(true);

    const response = await api.get("/products");

    console.log("Products:", response.data);

    setProducts(response.data);
  } catch (error) {
    console.error("Error fetching products:", error);

    setProducts([]);
  } finally {
    setLoading(false);
  }
};

 const handleSaveProduct = async (productData) => {
  try {
    const response = await api.post(
      "/products",
      productData
    );

    setProducts((prev) => [
      ...prev,
      response.data,
    ]);

    setModalOpen(false);
  } catch (error) {
    console.error(error);
  }
};

  const stats = {
    total: products.length,
    low: products.filter(
      (p) => p.stock_quantity > 0 && p.stock_quantity <= 10
    ).length,
    out: products.filter(
      (p) => p.stock_quantity === 0
    ).length,
    value: products.reduce(
      (sum, p) =>
        sum + p.stock_quantity * p.price,
      0
    ),
  };

  if (loading) {
    return <div>Loading Products...</div>;
  }

  return (
  <div className="p-6 md:p-8">

    {/* Header */}

    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Products
        </h1>

        <p className="text-gray-500 mt-1">
          Manage inventory, stock levels and product catalog
        </p>
      </div>

      <button
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
        onClick={() => setModalOpen(true)}
      >
        + Add Product
      </button>
    </div>

    {/* Stats */}

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500 mb-2">
          Total Products
        </p>

        <h2 className="text-3xl font-bold text-gray-900">
          {stats.total}
        </h2>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500 mb-2">
          Low Stock
        </p>

        <h2 className="text-3xl font-bold text-yellow-500">
          {stats.low}
        </h2>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500 mb-2">
          Out of Stock
        </p>

        <h2 className="text-3xl font-bold text-red-500">
          {stats.out}
        </h2>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500 mb-2">
          Inventory Value
        </p>

        <h2 className="text-3xl font-bold text-green-600">
          ₹{stats.value.toLocaleString()}
        </h2>
      </div>

    </div>

    {/* Table Section */}

    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">
          Product Inventory
        </h2>
      </div>

      <table className="w-full">

        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              ID
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Product Name
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              SKU
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Price
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Stock
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-6 py-4 text-gray-700">
                #{product.id}
              </td>

              <td className="px-6 py-4 font-medium text-gray-900">
                {product.name}
              </td>

              <td className="px-6 py-4 text-gray-600">
                {product.sku}
              </td>

              <td className="px-6 py-4 font-medium">
                ₹{product.price}
              </td>

              <td className="px-6 py-4">
                {product.stock_quantity}
              </td>

              <td className="px-6 py-4">
                <StockBadge
                  stockQuantity={product.stock_quantity}
                />
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>

    {modalOpen && (
      <Modal
        title="Add Product"
        onClose={() => setModalOpen(false)}
      >
        <ProductForm
          onSave={handleSaveProduct}
          onClose={() => setModalOpen(false)}
        />
      </Modal>
    )}

  </div>
);
}
