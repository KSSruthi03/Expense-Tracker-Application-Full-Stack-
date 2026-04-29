import { useNavigate } from "react-router-dom";
import "./navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="navbar">
            <h2 className="logo">Expense Tracker</h2>

            <div className="nav-links">
                <button onClick={() => navigate("/dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => navigate("/add-expense")}>
                    Add Expense
                </button>

                <button onClick={() => navigate("/analytics")}>
                    Analytics
                </button>

                <button onClick={handleLogout} className="logout">
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Navbar;