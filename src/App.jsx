
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ErrorBoundary from "./ErrorBoundary";
import AppRoutes from "./routes/AppRoutes";
import LanguageManager from "./core/components/LanguageManager";
import AuthFlow from "./components/Auth/AuthFlow";
import { AuthModalProvider } from "./components/Auth/AuthModalContext";
import { AuthProvider } from "./components/Auth/AuthContext";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AuthModalProvider>
          <LanguageManager />
          <Toaster  position="top-center" richColors />
          <ErrorBoundary>
            <AuthFlow />
            <AppRoutes />
          </ErrorBoundary>
        </AuthModalProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
