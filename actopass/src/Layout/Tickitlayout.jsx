import React from "react";
import { Outlet } from "react-router-dom";
import { Box, Typography } from "@mui/material";

export default function Tickitlayout() {
  return (
    <Box>
      {/* Optional Header or Tabs here */}
      <Outlet />
    </Box>
  );
}
