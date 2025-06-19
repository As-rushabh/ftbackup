import React, { useEffect } from "react";
import AppRoutes from "./Routes/AppRoutes";
import { setUser } from "./Redux/Slice/Authslice";
import { useDispatch, useSelector } from "react-redux";

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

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
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isAuthenticated", JSON.stringify(isAuthenticated));
  }, [user, isAuthenticated]);

  return <AppRoutes />;
}
