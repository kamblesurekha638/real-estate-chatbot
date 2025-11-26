import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

function ResultsChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="card p-3 mb-3">
      <h5>Price & Demand Trend</h5>

      <LineChart width={700} height={300} data={data}>
        <XAxis dataKey="Year" />
        <YAxis />
        <Tooltip />
        <Legend />

        <Line dataKey="Price" stroke="blue" type="monotone" />
        <Line dataKey="Demand" stroke="green" type="monotone" />
      </LineChart>
    </div>
  );
}

export default ResultsChart;
