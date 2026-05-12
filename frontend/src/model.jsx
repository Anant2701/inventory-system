import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Cpu,
  TrendingUp,
  Gauge,
  Brain,
  Database,
  Layers,
  GitBranch,
} from "lucide-react";

const ModelTraining = () => {
  const [modelInfo, setModelInfo] = useState({});
  const [featureData, setFeatureData] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);
  const [dataset, setDataset] = useState([]);
  const [predictionData, setPredictionData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/model-info")
      .then((res) => res.json())
      .then((data) => setModelInfo(data));

    fetch("http://localhost:8000/feature-importances")
      .then((res) => res.json())
      .then((data) => setFeatureData(data));

    fetch("http://localhost:8000/model-comparison")
      .then((res) => res.json())
      .then((data) => setComparisonData(data));

    fetch("http://localhost:8000/dataset-preview")
      .then((res) => res.json())
      .then((data) => setDataset(data));

    fetch("http://localhost:8000/prediction-plot")
      .then((res) => res.json())
      .then((data) => setPredictionData(data));
  }, []);

  useEffect(() => {
    fetch("http://localhost:8000/prediction-plot")
      .then((res) => res.json())
      .then((data) => {
        console.log("Prediction Data:", data);
        setPredictionData(data);
      });
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Model Training Analytics</h1>

      {/* METRIC TILES */}

      {/* COMPACT METRICS ROW */}

      <div className="grid grid-cols-7 gap-3 mb-8">
        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="text-green-500 w-5 h-5" />
            <p className="text-xs text-gray-500">Model</p>
          </div>

          <p className="text-lg font-semibold text-green-600">
            {modelInfo.model}
          </p>
        </div>

        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="text-blue-500 w-5 h-5" />
            <p className="text-xs text-gray-500">R² Score</p>
          </div>

          <p className="text-lg font-semibold text-blue-600">
            {modelInfo.r2_score}
          </p>
        </div>

        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <Gauge className="text-purple-500 w-5 h-5" />
            <p className="text-xs text-gray-500">MAE</p>
          </div>

          <p className="text-lg font-semibold text-purple-600">
            {modelInfo.mae}
          </p>
        </div>

        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <Brain className="text-orange-500 w-5 h-5" />
            <p className="text-xs text-gray-500">RMSE</p>
          </div>

          <p className="text-lg font-semibold text-orange-600">
            {modelInfo.rmse}
          </p>
        </div>

        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <Database className="text-indigo-500 w-5 h-5" />
            <p className="text-xs text-gray-500">Dataset</p>
          </div>

          <p className="text-lg font-semibold text-indigo-600">
            {modelInfo.dataset_size}
          </p>
        </div>

        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <Layers className="text-teal-500 w-5 h-5" />
            <p className="text-xs text-gray-500">Features</p>
          </div>

          <p className="text-lg font-semibold text-teal-600">
            {modelInfo.features}
          </p>
        </div>

        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-2 mb-1">
            <GitBranch className="text-pink-500 w-5 h-5" />
            <p className="text-xs text-gray-500">Split</p>
          </div>

          <p className="text-lg font-semibold text-pink-600">
            {modelInfo.train_split}/{modelInfo.test_split}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">
          Actual vs Predicted UPDRS
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="index" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="actual"
              stroke="#6366f1"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#10b981"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">Top Feature Importance</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={featureData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="feature" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="importance" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* DATASET TABLE */}

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">Dataset Preview</h2>

        <table className="w-full text-sm">
          <thead className="border-b">
            <tr>
              <th className="text-left p-2">Jitter</th>
              <th className="text-left p-2">Shimmer</th>
              <th className="text-left p-2">HNR</th>
              <th className="text-left p-2">RPDE</th>
              <th className="text-left p-2">DFA</th>
              <th className="text-left p-2">Spread1</th>
              <th className="text-left p-2">UPDRS</th>
            </tr>
          </thead>

          <tbody>
            {dataset.map((row, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-2">{row.jitter}</td>
                <td className="p-2">{row.shimmer}</td>
                <td className="p-2">{row.hnr}</td>
                <td className="p-2">{row.rpde}</td>
                <td className="p-2">{row.dfa}</td>
                <td className="p-2">{row.spread1}</td>
                <td className="p-2 font-semibold">{row.updrs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModelTraining;
