import React from "react";
import { Outlet } from "react-router-dom";
import { Box, Typography } from "@mui/material";

export default function Tickitlayout() {
  return (
    <Box>
      <Outlet />
    </Box>
  );
}
