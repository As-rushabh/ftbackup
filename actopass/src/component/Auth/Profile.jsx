import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../Redux/Slice/Authslice";
import { Box, Button, Typography } from "@mui/material";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Box sx={{ p: 2 }}>
      {user?.Profile_Image_Base64 && (
        <img
          src={`data:image/jpeg;base64,${user.Profile_Image_Base64}`}
          alt="Profile"
          style={{ width: 100, height: 100, borderRadius: "50%" }}
        />
      )}

      <Typography variant="h6">Welcome, {user?.FullName}</Typography>
      <Typography variant="body2">Mobile: {user?.MobileNo}</Typography>
      <Typography variant="body2">Gender: {user?.Gender}</Typography>
      <Typography variant="body2">DOB: {user?.DOB}</Typography>

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Box>
  );
}
