import React from "react";
import { Toaster } from "react-hot-toast";
import AppRouter from "./router/AppRouter";
import { AppProvider } from "./context/AppContext";
import { AuthProvider } from "./hooks/useAuth";

function App() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <AuthProvider>
        <AppProvider>
          <Toaster position="top-center" />
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
            }}
          >
            <AppRouter />
          </div>
        </AppProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
