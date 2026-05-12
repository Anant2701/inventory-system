  import { useState, useRef } from "react";
  import "./style.css";

  export default function Prediction() {
    const [formData, setFormData] = useState({
      age: "",
      gender: "",
      tremor: 0,
      rigidity: 0,
      bradykinesia: 0,
      balance: 0,
      walking_difficulty: 0,
      speech_problem: 0,
      sleep_disorder: 0,
      loss_of_smell: 0,
      sleep_hours: 0,
      activity_level: 0,
      stress_level: "low",
      disease_duration: 0,
      updrs_score: 0,
    });

    const [result, setResult] = useState(null);
    const [showInfo, setShowInfo] = useState(false);
    const resultRef = useRef(null);
    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const handleChange = (e) => {
      let value = e.target.value;

      if (e.target.name === "disease_duration") {
        value = clamp(parseFloat(value) || 0, 0, 100);
      }

      if (e.target.name === "updrs_score") {
        value = Math.max(0, parseFloat(value) || 0);
      }

      setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSlider = (name, value) => {
      const max = name === "sleep_hours" ? 24 : 5;
      const val = clamp(parseInt(value), 0, max);
      setFormData({ ...formData, [name]: val });
    };

    const getUserProgress = () => {
      const fields = [
        "tremor","rigidity","bradykinesia","balance",
        "walking_difficulty","speech_problem","sleep_disorder",
        "loss_of_smell","activity_level"
      ];

      let sum = fields.reduce((acc, f) => acc + formData[f], 0);
      let max = fields.length * 5;

      return `${(sum / max) * 100}%`;
    };

    const handlePredict = async () => {
  const response = await fetch("http://127.0.0.1:8000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await response.json();
  setResult(data);

  // scroll to result
  setTimeout(() => {
   resultRef.current?.scrollIntoView({
  behavior: "smooth",
  block: "center",
});
  }, 100);
};

    const FeatureRow = (label, name) => {
      const max = name === "sleep_hours" ? 24 : 5;

      return (
        <div className="flex flex-col gap-1">

          <div className="flex items-center gap-4">
            <span className="w-40">{label}</span>

            <input
              type="range"
              min="0"
              max={max}
              value={formData[name]}
              onChange={(e) => handleSlider(name, e.target.value)}
              className="flex-1 slider-blue"
              style={{ "--value": `${(formData[name] / max) * 100}%` }}
            />

            <input
              type="number"
              min="0"
              max={max}
              value={formData[name]}
              onChange={(e) => handleSlider(name, e.target.value)}
              className="w-16 border rounded px-2 py-1 text-center"
            />
          </div>
        </div>
      );
    };

    const getSeverityColor = (severity) => {
    return `
      ${severity === "Very Mild" ? "bg-green-300 text-green-700" : ""}
      ${severity === "Mild" ? "bg-green-100 text-green-700" : ""}
      ${severity === "Moderate" ? "bg-yellow-100 text-yellow-700" : ""}
      ${severity === "Severe" ? "bg-red-100 text-red-700" : ""}
      ${severity === "Very Severe" ? "bg-purple-100 text-purple-700" : ""}
    `;
  };

    return (
        <div className="p-10">
  {result && (
    <div ref={resultRef} className="bg-white shadow rounded-xl p-4 border mb-6">
        <h2 className="text-xl font-semibold mb-3">Prediction Result</h2>

        <p>UPDRS: <b>{result.updrs_score}</b></p>

      <p className="mb-2">
        Severity:{" "}
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getSeverityColor(result.severity)}`}>
          {result.severity}
        </span>
      </p>

      <p className="mb-3">
        Accuracy: <b className="text-blue-600">{result.accuracy}%</b>
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-3 rounded">
        <div
          className={`h-3 rounded transition-all duration-500 ${getSeverityColor(result.severity)}`}
          style={{ width: `${Math.min(result.updrs_score * 2, 100)}%` }}
        ></div>
      </div>

    </div>
  )}


        <div className="bg-white shadow rounded-xl p-6 border">

          <h2 className="text-xl font-semibold mb-4">
            Patient Information
          </h2>

          <div className="flex gap-4 mb-4">
            <input
              type="number"
              min="0"
              name="age"
              placeholder="Age"
              className="border p-2 rounded w-full"
              onChange={handleChange}
            />

          <select
    name="gender"
    value={formData.gender}
    className="border p-2 rounded w-full"
    onChange={handleChange}
  >
    <option value="" disabled>Select Gender</option>
    <option value="male">Male</option>
    <option value="female">Female</option>
    <option value="other">Others</option>
  </select>
          </div>

          <hr className="mb-4" />

          <h3 className="text-lg font-semibold mb-4">
            Clinical Features
          </h3>

          <div className="grid grid-cols-2 gap-x-10 gap-y-4">

            {FeatureRow("Tremor Severity", "tremor")}
            {FeatureRow("Sleep Hours", "sleep_hours")}

            {FeatureRow("Rigidity Level", "rigidity")}
            {FeatureRow("Physical Activity", "activity_level")}

            {FeatureRow("Bradykinesia (Slow Movements)", "bradykinesia")}
            <div className="flex items-center gap-4">
              <span className="w-40">Stress Level</span>
              <select
                name="stress_level"
                value={formData.stress_level}
                onChange={handleChange}
                className="flex-1 border rounded p-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {FeatureRow("Balance Issues", "balance")}
            <div className="flex items-center gap-4">
              <span className="w-40">Disease Durations (years)</span>
              <input
                type="number"
                name="disease_duration"
                min="0"
                className="flex-1 border rounded p-2"
                onChange={handleChange}
              />
            </div>

            {FeatureRow("Walking Difficulty", "walking_difficulty")}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-4">
                <span className="w-40 flex items-center gap-1">
                  UPDRS Score
                  <span
                    className="cursor-pointer text-blue-600"
                    onClick={() => setShowInfo(!showInfo)}
                  >
                    ⓘ
                  </span>
                </span>

                <input
                  type="number"
                  min="0"
                  name="updrs_score"
                  className="flex-1 border rounded p-2"
                  onChange={handleChange}
                />
              </div>

            
              {showInfo && (
                <div className="text-xs text-gray-600 bg-gray-100 p-2 rounded">
                  UPDRS measures Parkinson’s severity based on motor and
                  non-motor symptoms.
                </div>
              )}
            </div>

            {FeatureRow("Speech Problem", "speech_problem")}
            <div></div>

            {FeatureRow("Sleep Disorder", "sleep_disorder")}
            <div></div>

            {FeatureRow("Loss of Smell", "loss_of_smell")}
            <div></div>

          </div>
  <div className="flex justify-center mt-6">
    <button
      onClick={handlePredict}
      className="bg-blue-600 text-white px-6 py-2 rounded"
    >
      Predict Parkinson's
    </button>
  </div>
        </div>
      </div>
    );
  }