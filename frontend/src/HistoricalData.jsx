import { useEffect, useState } from "react";
import { Database, Users, Trash2 } from "lucide-react";

const HistoricalData = () => {
  const [patients, setPatients] = useState([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/historical-data")
      .then((res) => res.json())
      .then((data) => setPatients(data));
  }, []);

  const openDeleteDialog = (id) => {
  setSelectedPatientId(id);
  setDeleteDialogOpen(true);
};

const handleConfirmDelete = async () => {
  try {
    const response = await fetch(`http://localhost:8000/historical-data/${selectedPatientId}`, {
      method: "DELETE",
    });

    if (response.ok) {
      setPatients((prev) => prev.filter((p) => p.patient_id !== selectedPatientId));
    } else {
      alert("Failed to delete record!");
    }
  } catch (error) {
    console.error("Error deleting record:", error);
    alert("An error occurred while deleting the record.");
  } finally {
    setDeleteDialogOpen(false);
    setSelectedPatientId(null);
  }
};

const handleCancelDelete = () => {
  setDeleteDialogOpen(false);
  setSelectedPatientId(null);
};

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Historical Patient Data</h1>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-4 rounded-xl shadow flex items-center gap-3">
          <Database className="text-blue-500" />

          <div>
            <p className="text-gray-500 text-sm">Total Predictions</p>
            <p className="text-xl font-semibold">{patients.length}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow flex items-center gap-3">
          <Users className="text-green-500" />

          <div>
            <p className="text-gray-500 text-sm">Unique Patients</p>
            <p className="text-xl font-semibold">{patients.length}</p>
          </div>
        </div>
      </div>

      {/* TABLE */}

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">
          Recent Patient Predictions
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b text-gray-500 text-sm">
              <tr>
                <th className="py-3">Patient ID</th>
                <th>Age</th>
                <th>Gender</th>
                <th>UPDRS Score</th>
                <th>Severity</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((p, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 font-medium">{p.patient_id}</td>

                  <td>{p.age}</td>

                  <td>{p.gender}</td>

                  <td className="font-semibold">{p.updrs_score}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium
                      ${p.severity === "Very Mild" && "bg-green-300 text-green-700"}
                      ${p.severity === "Mild" && "bg-green-100 text-green-700"}
                      ${p.severity === "Moderate" && "bg-yellow-100 text-yellow-700"}
                      ${p.severity === "Severe" && "bg-red-100 text-red-700"}
                      ${p.severity === "Very Severe" && "bg-purple-100 text-purple-700"}
                      `}
                    >
                      {p.severity}
                    </span>
                  </td>
                 <td>
  <Trash2
    className="cursor-pointer text-red-500"
    onClick={() => openDeleteDialog(p.patient_id)}
  />
</td>
                </tr>
              ))}
            </tbody>
          </table>
          {deleteDialogOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg p-6 w-96">
      <h2 className="text-lg font-semibold mb-4">Confirm Delete</h2>
      <p className="mb-6">Are you sure you want to delete this record?</p>
      <div className="flex justify-end gap-3">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={handleCancelDelete}
        >
          Cancel
        </button>
        <button
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          onClick={handleConfirmDelete}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}
        </div>
      </div>
    </div>
  );
};

export default HistoricalData;
