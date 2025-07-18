import { useEffect, useState } from "react";

const useIpAddress = () => {
  const [ipAddress, setIpAddress] = useState("");

  useEffect(() => {
    fetch("https://api64.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => {
        setIpAddress(data.ip);
      })
      .catch((err) => {
        console.error("IP fetch error:", err);
      });
  }, []);

  return ipAddress;
};

export default useIpAddress;
