import { useEffect, useState } from "react";
import API from "./services/api";
import Navbar from "./Navbar";

import { Pie,Bar } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

function Analytics() {
  const [data, setData] = useState({});
  const [monthlyData, setMonthlyData] = useState({});



const fetchMonthly = async () => {
  const res = await API.get("/monthly-summury");
  setMonthlyData(res.data.data);
};

  useEffect(() => {
    fetchData();
    fetchMonthly();
  }, []);

  const fetchData = async () => {
    try {
      const res = await API.get("/category-summary");
      setData(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: ["red", "blue", "green", "orange"]
      }
    ]
  };

  const barData = {
  labels: Object.keys(monthlyData),
  datasets: [
    {
      label: "Monthly Expenses",
      data: Object.values(monthlyData)
    }
  ]
};

 
 return (
  <div>
    <Navbar />

    <h2 style={{ textAlign: "center" }}>Analytics</h2>

    {/* PIE CHART */}
    <div style={{ width: "400px", margin: "auto" }}>
      <Pie data={chartData} />
    </div>

    {/* BAR CHART */}
    <div style={{ width: "500px", margin: "30px auto" }}>
      <h3>Monthly Expenses</h3>
      <Bar data={barData} />
    </div>
  </div>
);
}
export default Analytics;