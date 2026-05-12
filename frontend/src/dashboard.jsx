import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "./style.css";
import { Users, Brain, Database, BarChart3 } from "lucide-react";

const Dashboard = () => {
  const [chartData, setChartData] = useState([]);
  const [stats, setStats] = useState(null);
  const [patients, setPatients] = useState([]);
  const [modelComparison, setModelComparison] = useState([]);
  const [featureImportance, setFeatureImportance] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/chart-data")
      .then((res) => res.json())
      .then((data) => setChartData(data));

    fetch("http://localhost:8000/dashboard-stats")
      .then((res) => res.json())
      .then((data) => setStats(data));

    fetch("http://localhost:8000/recent-predictions")
      .then((res) => res.json())
      .then((data) => setPatients(data));

    fetch("http://localhost:8000/model-comparison")
      .then((res) => res.json())
      .then((data) => setModelComparison(data));

    fetch("http://localhost:8000/feature-importance")
      .then((res) => res.json())
      .then((data) => setFeatureImportance(data));
  }, []);

  if (!stats) {
    return <div className="p-10">Loading Dashboard...</div>;
  }

  const comparisonData = [
  {
    paper: "PMC Clinical ML Study, 2022",
    accuracy: 78.5,
    description: "Clinical + Behavioral Features",
    color: "#3b82f6",
  },
  {
    paper: "AJRCOS Prediction Paper, 2024",
    accuracy: 89,
    description: "Clinical Parameter-Based ML",
    color: "#22c55e",
  },
  {
    paper: "ScienceDirect Clinical Paper, 2023",
    accuracy: 92.5,
    description: "Clinical & Biomedical Features",
    color: "#facc15",
  },
  {
    paper: "Nature npj Parkinson’s, 2025",
    accuracy: 90,
    description: "Progression / Risk Modeling",
    color: "#a855f7",
  },
  {
    paper: "NeuroPredict Model,2026",
    accuracy: 95.5,
    description: "XGBoost + SHAP (Strictly Clinical Data)",
    color: "#0f766e",
  },
];



  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">

      {/* Stat Cards */}

      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="text-blue-500" />
            </div>
            <p className="text-gray-900">Total Patients</p>
          </div>

          <h2 className="text-3xl font-bold text-blue-600">
            {stats.total_patients}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Brain className="text-purple-500" />
            </div>
            <p className="text-gray-900">Features Used</p>
          </div>

          <h2 className="text-3xl font-bold text-purple-600">
            {stats.features_used}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <Database className="text-green-500" />
            </div>
            <p className="text-gray-900">Best Model</p>
          </div>

          <h2 className="text-2xl font-bold text-green-600">
            {stats.model_name}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <BarChart3 className="text-orange-500" />
            </div>
            <p className="text-gray-900">Model R² Score</p>
          </div>

          <h2 className="text-3xl font-bold text-orange-500">
            {stats.r2_score}
          </h2>
        </div>
      </div>

      {/* Chart Section */}

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">
          Symptom Progression Analysis
        </h2>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="Tremor"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 5 }}
            />

            <Line
              type="monotone"
              dataKey="Bradykinesia"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 5 }}
            />

            <Line
              type="monotone"
              dataKey="Rigidity"
              stroke="#f97316"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">Feature Importance</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={featureImportance}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="feature" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="importance" fill="#6366f1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">
          Machine Learning Model Comparison
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={modelComparison}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="model" />

            <YAxis domain={[80, 100]} />

            <Tooltip />

            <Legend />

            <Bar dataKey="score" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    {/* Research Paper Accuracy Comparison */}

<div className="bg-white p-6 rounded-xl shadow mb-10">
  <div className="flex items-center justify-between mb-4">
    <div>
      <h2 className="text-xl font-semibold text-gray-800">
      Accuracy Comparison with Existing Models
      </h2>

      <p className="text-base text-gray-500 mt-1">
        ( Comparison with published Parkinson’s Disease Prediction studies
        based on strictly clinical datasets )
      </p>
    </div>

    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
      Best Accuracy: 95.5%
    </div>
  </div>

  <ResponsiveContainer width="100%" height={360}>
  <BarChart
    data={comparisonData}
    margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
  >
    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />

    <XAxis
      dataKey="paper"
      interval={0}
      height={60}
      tick={{
        fontSize: 12,
        fontWeight: 500,
      }}
    />

    <YAxis
      domain={[70, 100]}
      label={{
        value: "Accuracy (%)",
        angle: -90,
        position: "insideLeft",
      }}
    />

    <Tooltip
      formatter={(value) => [`${value}%`, "Accuracy"]}
      contentStyle={{
        borderRadius: "10px",
        border: "none",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
      }}
    />

    <Bar
      dataKey="accuracy"
      radius={[10, 10, 0, 0]}
    >
      {comparisonData.map((entry, index) => (
        <Cell key={`cell-${index}`} fill={entry.color} />
      ))}
    </Bar>
  </BarChart>
</ResponsiveContainer>

  {/* Description Cards */}

  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
    {comparisonData.map((item, index) => (
      <div
        key={index}
        className={`p-4 rounded-xl border ${
          item.paper === "NeuroPredict Model"
            ? "border-green-500 bg-green-50"
            : "border-gray-200 bg-gray-50"
        }`}
      >
        <div
          className="w-3 h-3 rounded-full mb-2"
          style={{ backgroundColor: item.color }}
        />

        <h3 className="font-semibold text-sm text-gray-800">
          {item.paper}
        </h3>

        <p className="text-xs text-gray-500 mt-1">
          {item.description}
        </p>

        <p
          className={`mt-3 text-lg font-bold ${
            item.paper === "NeuroPredict Model"
              ? "text-green-600"
              : "text-gray-700"
          }`}
        >
          {item.accuracy}%
        </p>
      </div>
    ))}
  </div>

  <div className="mt-2 bg-blue-50 border border-blue-100 rounded-xl p-8">
    <p className="text-sm text-gray-700">
      <span className="font-semibold text-blue-700">Key Insight:</span>{" "}
      Our proposed XGBoost + SHAP model achieved the highest prediction
      accuracy (95.5%) among compared studies using strictly clinical
      datasets for Parkinson’s disease assessment.
    </p>
  </div>
</div>
    </div>
  );
};

export default Dashboard;
