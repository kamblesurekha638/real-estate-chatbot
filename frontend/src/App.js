import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

import ChatInput from "./components/ChatInput";
import Summary from "./components/Summary";
import ResultsChart from "./components/ResultsChart";
import ResultsTable from "./components/ResultsTable";

function App() {
  const [summary, setSummary] = useState("");
  const [chartData, setChartData] = useState([]);
  const [tableData, setTableData] = useState([]);

  const sendQuery = async (query) => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/analyze/", {
        query,
      });

      setSummary(response.data.summary);
      setChartData(response.data.chart);
      setTableData(response.data.table);
    } catch (error) {
      setSummary("Error connecting to backend.");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Real Estate Analysis Chatbot</h2>

      <ChatInput onSend={sendQuery} />
      <Summary summary={summary} />
      <ResultsChart data={chartData} />
      <ResultsTable rows={tableData} />
    </div>
  );
}

export default App;
