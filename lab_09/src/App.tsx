import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { RecoilRoot, useRecoilValue } from "recoil";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { queryClient } from "./queryClient";
import { router } from "./router";
import { uiSettingsState } from "./state/uiState";
import "./index.css";

function AppRouter() {
  const auth = useAuth();
  return <RouterProvider router={router} context={{ auth }} />;
}

function ThemedApp() {
  const { theme } = useRecoilValue(uiSettingsState);

  return (
    <div className={`app-shell theme-${theme}`}>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RecoilRoot>
        <ThemedApp />
      </RecoilRoot>
    </QueryClientProvider>
  );
}

export default App;