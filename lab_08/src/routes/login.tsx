import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import RegistrationForm from "../components/RegistrationForm/RegistrationForm";
import { useAuth } from "../contexts/AuthContext";

export const Route = createFileRoute("/login")({
  beforeLoad: ({ context }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({ to: "/catalog" });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSuccess = (email: string) => {
    auth.login(email);
    navigate({ to: "/catalog" });
  };

  return (
    <section>
      <h1>Авторизация</h1>
      <RegistrationForm onSuccess={handleSuccess} />
    </section>
  );
}
