import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard.jsx";
import Students from "./pages/students.jsx";
import Layout from "./components/layout.jsx";
import Login from "./pages/login.jsx";
import "./App.css";
import Register from "./pages/register.jsx";
import { AuthProvider, useAuth } from "./hooks/context-api.jsx";
import TestContext from "./pages/test-context.jsx";
import TestContext2 from "./pages/test-context-2.jsx";
import IsAuthenticated from "./components/is-authenticated.jsx";
import IsAdmin from "./components/is-admin.jsx";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/"
            element={
              <IsAuthenticated>
                <IsAdmin>
                  <Layout />
                </IsAdmin>
              </IsAuthenticated>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="students" element={<Students />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
