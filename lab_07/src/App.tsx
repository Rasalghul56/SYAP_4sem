import React from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ProductProvider } from "./contexts/ProductContext";
import RegistrationForm from "./components/RegistrationForm/RegistrationForm";
import CatalogPage from "./components/Catalog/CatalogPage";
import Navbar from "./components/common/Navbar";
import "./index.css";

const AppContent: React.FC = () => {
  const { isAuthenticated, login } = useAuth();

  if (!isAuthenticated) {
    return <RegistrationForm onSuccess={login} />;
  }

  return (
    <>
      <Navbar />
      <ProductProvider>
        <CatalogPage />
      </ProductProvider>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;