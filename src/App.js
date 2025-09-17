import React, { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    Time: "",
    V1: "",
    V2: "",
    V3: "",
    V4: "",
    V5: "",
    V6: "",
    V7: "",
    V8: "",
    V9: "",
    V10: "",
    V11: "",
    V12: "",
    V13: "",
    V14: "",
    V15: "",
    V16: "",
    V17: "",
    V18: "",
    V19: "",
    V20: "",
    V21: "",
    V22: "",
    V23: "",
    V24: "",
    V25: "",
    V26: "",
    V27: "",
    V28: "",
    Amount: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // ✅ Backend URL
    const res = await axios.post("https://fraud-backend-dhuh.onrender.com/predict", formData);



    setResult(res.data);
  } catch (err) {
    console.error(err);
    alert("Error connecting to backend. Make sure FastAPI is running!");
  }
};



  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Fraud Detection System</h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white shadow-xl rounded-2xl p-6 w-full max-w-4xl"
      >
        {Object.keys(formData).map((field, index) => (
          <input
            key={index}
            type="number"
            name={field}
            placeholder={field}
            value={formData[field]}
            onChange={handleChange}
            className="border p-2 rounded-md focus:ring focus:ring-blue-300"
            required
          />
        ))}

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Predict
        </button>
      </form>

      {result && (
        <div className="mt-6 bg-white p-6 shadow-md rounded-lg text-center">
          <h2 className="text-xl font-semibold text-gray-700">Prediction Result</h2>
          <p className="mt-2 text-lg">
            {result.label === 1 ? "⚠️ Fraud Transaction Detected" : "✅ Normal Transaction"}
          </p>
          <p className="text-gray-500 mt-1">
            Probability: {(result.probability * 100).toFixed(2)}%
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
