import React from "react";
import { Outlet } from "react-router-dom";
import { Box, Typography } from "@mui/material";

export default function ServicesLayout() {
  return (
    <Box p={2}>
      <Typography variant="h4" mb={2}>
        Our Services
      </Typography>
      <Outlet />
    </Box>
  );
}
