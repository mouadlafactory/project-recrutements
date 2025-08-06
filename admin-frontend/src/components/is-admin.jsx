import { useBawabaLstore } from "../hooks/context-api.jsx";
import { Navigate } from "react-router-dom";

const IsAdmin = ({ children }) => {
  const { isAdmin } = useBawabaLstore();
  return isAdmin ? children : null;
};

export default IsAdmin;
