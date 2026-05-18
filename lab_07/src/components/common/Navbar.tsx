import React from "react";
import { useAuth } from "../../contexts/AuthContext";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "white"
    }}>
      <h2 style={{ margin: 0 }}>Мой магазин</h2>
      <div style={{ display: "flex", gap: 15, alignItems: "center" }}>
        <span>👤 {user?.email}</span>
        <button onClick={logout} style={{
          padding: "5px 15px",
          backgroundColor: "#dc3545",
          border: "none",
          borderRadius: 5,
          color: "white",
          cursor: "pointer"
        }}>
          Выйти
        </button>
      </div>
    </nav>
  );
};

export default Navbar;