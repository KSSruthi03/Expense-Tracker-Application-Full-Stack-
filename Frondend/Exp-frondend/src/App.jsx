import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Registration";
import Dashboard from "./Dashboard";
import AddExpense from "./AddExpense"
import ProtectedRoute from "./ProtextedRoute";
import Analytics from "./Analytics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-expense" element={<AddExpense />} />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } 
      />

      <Route path="/add-expense" element={
        <ProtectedRoute>
          <AddExpense />  
        </ProtectedRoute>
      } 
      />  

      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  );
}

export default App;

// function App() {
//   return <h1>App is working 🔥</h1>;
// }

// export default App;


