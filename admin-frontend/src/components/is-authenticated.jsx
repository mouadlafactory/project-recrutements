import { useBawabaLstore } from "../hooks/context-api.jsx";
import { Navigate } from "react-router-dom";

const IsAuthenticated = ({ children }) => {
  const { isAuthenticated } = useBawabaLstore();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default IsAuthenticated;