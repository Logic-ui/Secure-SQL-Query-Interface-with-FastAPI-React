import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const TextAreaPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [text, setText] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    const token = localStorage.getItem("token");

    console.log("Auth:", auth, "Token:", token); // Debugging log

    if (auth === "true" && token) {
      setIsAuthenticated(true);
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Not authenticated!");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/generate-sql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ question: text }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();
      console.log("Response:", data); // Check the response
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (!isAuthenticated) {
    return <p>Redirecting to login...</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Text Area Page</h2>
      <textarea
        className="w-96 p-2 border rounded"
        placeholder="Enter text here..."
        rows={10}
        cols={50}
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      <div>
      <button
        type="button"
        className="mt-4 bg-green-500 text-white p-2 rounded hover:bg-green-600"
        onClick={handleSubmit}
      >
        Submit
      </button>
      </div>
    </div>
  );
};

export default TextAreaPage;
