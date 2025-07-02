import React from "react";
import { Box, Typography, Grid, ButtonBase } from "@mui/material";
import { filterTabs } from "../../pages/DiscountEvents";

export default function OfferFilterTabs({ activeFilter, setActiveFilter }) {
  return (
    <Box sx={{ textAlign: "center", mb: 4 }}>
      <Typography
        variant="h6"
        sx={{ mb: 2, fontWeight: 600, letterSpacing: 1, color: "#555" }}
      >
        FILTER OFFERS BY
      </Typography>
      <Grid
        container
        spacing={2}
        justifyContent="center"
        sx={{ flexWrap: "wrap" }}
      >
        {filterTabs.map((tab) => (
          <Grid item key={tab.key}>
            <ButtonBase
              onClick={() => setActiveFilter(tab.key)}
              sx={{
                width: 90,
                height: 90,
                border: "1px solid",
                borderColor:
                  activeFilter === tab.key ? "primary.main" : "grey.300",
                borderRadius: 2,
                flexDirection: "column",
                p: 1,
                bgcolor: activeFilter === tab.key ? "primary.50" : "#fff",
                transition: "0.2s",
                "&:hover": {
                  boxShadow: 2,
                },
              }}
            >
              <Box sx={{ mb: 1 }}>
                {typeof tab.icon === "string" ? (
                  <Box
                    component="img"
                    src={tab.icon}
                    alt={tab.label}
                    sx={{ width: 30, height: 30 }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color:
                        activeFilter === tab.key
                          ? "primary.main"
                          : "text.disabled",
                    }}
                  >
                    {tab.icon}
                  </Box>
                )}
              </Box>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.75rem",
                  fontWeight: activeFilter === tab.key ? 600 : 400,
                  color:
                    activeFilter === tab.key ? "primary.main" : "text.disabled",
                }}
              >
                {tab.label}
              </Typography>
            </ButtonBase>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
