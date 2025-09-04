import React, { useEffect, useState } from "react";
import AppRoutes from "./Routes/AppRoutes";
import { setUser } from "./Redux/Slice/Authslice";
import { useDispatch, useSelector } from "react-redux";
import { setTrackingData } from "./Redux/Slice/trackingSlice";
import { v4 as uuidv4 } from "uuid";
import { getIpAddress } from "./utils/UseIp";
import { HelmetProvider } from "react-helmet-async";
import { trackEvent } from "./utils/facebook";
export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [ip, setIp] = useState("");

  const getDeviceUniqueId = () => {
    let deviceId = localStorage.getItem("deviceUniqueId");
    if (!deviceId) {
      deviceId = uuidv4();
      localStorage.setItem("deviceUniqueId", deviceId);
    }
    return deviceId;
  };

  useEffect(() => {
    const updateTracking = async () => {
      const ip = await getIpAddress();
      setIp(ip);
    };
    updateTracking();
  }, []);
  useEffect(() => {
    if (window.fbq) {
      console.log("📊 FB Pixel PageView:", location.pathname);
      window.fbq("track", "PageView", {
        test_event_code: "TEST83135",
      });
    } else {
      console.warn("⚠️ FB Pixel not loaded yet");
    }
  }, [location]);

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     const storedUser = localStorage.getItem("user");
  //     if (storedUser) {
  //       try {
  //         dispatch(setUser(JSON.parse(storedUser)));
  //       } catch (e) {
  //         console.error("Invalid user data in localStorage", e);
  //       }
  //     }
  //   }
  // }, [dispatch, isAuthenticated]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedAuth = localStorage.getItem("isAuthenticated");

    if (storedUser && storedAuth === "true") {
      try {
        dispatch(setUser(JSON.parse(storedUser)));
      } catch (e) {
        console.error("Invalid user data in localStorage", e);
      }
    }
  }, [dispatch]);

  useEffect(() => {
    if (ip) {
      const deviceId = getDeviceUniqueId();
      dispatch(
        setTrackingData({
          DeviceUniqueId: deviceId,
          DeviceType: "web",
          IpAddress: ip,
          Mobile_LoginId: user?.Mobile_Loginid || 0,
        })
      );
    }
  }, [dispatch, ip, user?.Mobile_Loginid]);
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (
        (event.key === "user" && event.newValue === null) ||
        (event.key === "isAuthenticated" && event.newValue === "false")
      ) {
        window.location.reload();
      }

      if (event.key === "user" && event.newValue) {
        const newUser = JSON.parse(event.newValue);
        dispatch(setUser(newUser));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [dispatch]);

  return (
    <>
      <HelmetProvider>
        <AppRoutes />
      </HelmetProvider>
    </>
  );
}
