import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import API from "./services/api";
import "./dashboard.css";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar.jsx";
// import AddExpense from "./AddExpense.jsx";

// ✅ register chart
ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
     const navigate = useNavigate();
    const [expenses, setExpenses] = useState([]);
    const [total, setTotal] = useState(0);
    const [categoryData, setCategoryData] = useState({}); // ✅ moved here
    const [editing, setEditing] = useState(null);
   


    const loadData = () => {
        fetchData();
        fetchCategory();
    };

    useEffect(() => {
        loadData();
    }, []);


    const fetchData = async () => {
        try {
            const res = await API.get("/todays-exp"); // ✅ fixed
            setExpenses(res.data.expenses);
            setTotal(res.data.total);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchCategory = async () => {
        try {
            const res = await API.get("/category-summary");
            console.log("API RESPONSE:", res.data.data);
            setCategoryData(res.data.data);
        } catch (err) {
            console.log(err);
        }
    };

    const pieData = {
        labels: Object.keys(categoryData),
        datasets: [
            {
                data: Object.values(categoryData),
                backgroundColor: ["red", "blue", "green", "orange", "purple"]
            }
        ]
    };


    const handleDelete = async (id) => {
        try {
            await API.delete(`/delete/${id}`);
            alert("Deleted");
            loadData(); // refresh
        } catch (err) {
            console.log(err);
        }
    };

    const handleEdit = (exp) => {
  setEditing(exp);
};


const updateExpense = async () => {
  try {
    await API.put(`/update/${editing._id}`, editing);

    alert("Updated");

    setEditing(null);
    loadData();
  } catch (err) {
    console.log(err);
  }
};

    return (
  <div>
    <Navbar />

    <div className="dashboard">
      <h2>Dashboard</h2>

      <button onClick={() => navigate("/add-expense")}>
        Add Expense
      </button>

      <div className="total-box">
        <h3>Total Today: ₹{total}</h3>
      </div>

      {/* ✅ EDIT BOX */}
      {editing && (
        <div className="edit-box">
          <h3>Edit Expense</h3>

          <input
            value={editing.title}
            onChange={(e) =>
              setEditing({ ...editing, title: e.target.value })
            }
          />

          <input
            type="number"
            value={editing.amount}
            onChange={(e) =>
              setEditing({ ...editing, amount: e.target.value })
            }
          />

          <input
            value={editing.category}
            onChange={(e) =>
              setEditing({ ...editing, category: e.target.value })
            }
          />

          <button onClick={updateExpense}>Update</button>
        </div>
      )}

      {/* ✅ CHART */}
      <div style={{ width: "300px", margin: "20px auto" }}>
        <h4>Category Chart</h4>
        <Pie data={pieData} />
      </div>

      {/* ✅ EXPENSE LIST */}
      <div className="expense-list">
        <h4>Expenses</h4>

        {expenses.length === 0 ? (
          <p>No expenses today</p>
        ) : (
          expenses.map((exp) => (
            <div key={exp._id} className="expense-item">
              <p><strong>{exp.title}</strong></p>
              <p>₹{exp.amount}</p>
              <p>{exp.category}</p>

              <button onClick={() => handleEdit(exp)}>Edit</button>
              <button onClick={() => handleDelete(exp._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  </div>
);
}
export default Dashboard;