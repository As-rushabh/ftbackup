import { useSelector } from "react-redux";
import LoginModal from "../component/Auth/LoginModal";
import { useNavigate } from "react-router-dom";
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
export default ProtectedRoute;
