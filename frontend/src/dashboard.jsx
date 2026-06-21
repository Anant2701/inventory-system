import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import { useEffect, useState } from "react";
import api from "../src/services/api";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4"];

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("/dashboard");
    setDashboard(res.data);
  };

  if (!dashboard) {
    return <div className="p-10">Loading...</div>;
  }

  const kpis = dashboard.kpis;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* KPI CARDS */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card title="Revenue" value={`₹${kpis.revenue}`} />
        <Card title="Orders" value={kpis.orders} />
        <Card title="Customers" value={kpis.customers} />
        <Card title="Products" value={kpis.products} />
      </div>

      {/* ROW 1 */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* ORDER STATUS */}
        <ChartCard title="Order Status">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboard.order_status}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
              >
                {dashboard.order_status.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* MONTHLY SALES */}
        <ChartCard title="Monthly Sales">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboard.monthly_sales}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line dataKey="revenue" stroke="#6366f1" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* CUSTOMER REVENUE */}
        <ChartCard title="Customer Revenue">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboard.customer_revenue}>
              <XAxis dataKey="customer" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* PRODUCT SALES */}
        <ChartCard title="Product Sales">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboard.product_sales}>
              <XAxis dataKey="product" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sold" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>

      {/* ROW 3 */}
      <div className="grid grid-cols-2 gap-6">

        {/* CITY DISTRIBUTION */}
        <ChartCard title="City Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboard.city_distribution}
                dataKey="count"
                nameKey="city"
                outerRadius={100}
              >
                {dashboard.city_distribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* RECENT ORDERS */}
        <ChartCard title="Recent Orders">
          <div className="space-y-3">
            {dashboard.recent_orders.map((o) => (
              <div key={o.id} className="flex justify-between border-b pb-2">
                <span>Order #{o.id}</span>
                <span>₹{o.amount}</span>
                <span>{o.status}</span>
              </div>
            ))}
          </div>
        </ChartCard>

      </div>

    </div>
  );
}

/* COMPONENTS */

function Card({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h3 className="text-gray-500">{title}</h3>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}