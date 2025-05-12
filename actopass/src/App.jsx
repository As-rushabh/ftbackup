import React, { useEffect } from "react";
import AppRoutes from "./Routes/AppRoutes";
import { setUser } from "./Redux/Slice/Authslice";
import { useDispatch, useSelector } from "react-redux";

export default function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          dispatch(setUser(JSON.parse(storedUser)));
        } catch (e) {
          console.error("Invalid user data in localStorage", e);
        }
      }
    }
  }, [dispatch, isAuthenticated]);

  return <AppRoutes />;
}
