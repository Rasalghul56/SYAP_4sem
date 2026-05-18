import React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "../../contexts/AuthContext";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "white"
    }}>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        <h2 style={{ margin: 0, color: "white" }}>Мой магазин</h2>
      </Link>
      <div style={{ display: "flex", gap: 15, alignItems: "center" }}>
        <Link to="/" style={{ color: "white" }}>Главная</Link>
        <Link to="/catalog" style={{ color: "white" }}>Каталог</Link>
        {!user && <Link to="/login" style={{ color: "white" }}>Войти</Link>}
        {user && <span>👤 {user.email}</span>}
        {user && <button onClick={handleLogout} style={{
          padding: "5px 15px",
          backgroundColor: "#dc3545",
          border: "none",
          borderRadius: 5,
          color: "white",
          cursor: "pointer"
        }}>
          Выйти
        </button>}
      </div>
    </nav>
  );
};

export default Navbar;