import { useState } from "react";
import API from "./services/api";
import { useNavigate } from "react-router-dom";
import "./addExpense.css";

function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const navigate = useNavigate();

  const handleAdd = async () => {
    try {
      await API.post("/expense", {
        title,
        amount,
        category
      });

      alert("Expense added");

      setTitle("");
      setAmount("");
      setCategory("");

      navigate("/dashboard"); // ✅ go back
    } catch (err) {
      console.log(err);
      alert("Failed to add");
    }
  };

  return (
    <div className="add-box">
      <h3>Add Expense</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Food">Food</option>
        <option value="Entertainment">Entertainment</option>
         <option value="Bills">Bills</option>
      </select>

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddExpense;