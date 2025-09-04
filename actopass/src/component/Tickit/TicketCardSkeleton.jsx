import React from "react";
import { Box, Card, Skeleton, Divider, Chip, Grid } from "@mui/material";

const TicketCardSkeleton = () => {
  return (
    <Box sx={{ mt: 4, px: 0 }}>
      <Card
        sx={{
          display: "flex",
          flexDirection: "row",
          borderRadius: 2,
          justifyContent: "space-evenly",
          boxShadow: "0 0 0 1px inset rgba(237, 234, 234, 1)",
          p: 2,
          position: "relative",
          gap: { xs: 0, md: 2 },
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        {/* Image Placeholder */}
        <Box sx={{ width: { xs: "45%", md: "25%" } }}>
          <Skeleton
            variant="rectangular"
            width="100%"
            height={140}
            sx={{ borderRadius: 2 }}
          />
        </Box>

        {/* Content Placeholder */}
        <Box
          sx={{
            width: { xs: "55%", md: "73%" },
            display: "flex",
            flexDirection: "column",
            borderLeft: { xs: "none", md: "2px dashed rgb(229,229,229)" },
            pl: 2,
          }}
        >
          {/* Title, Date, Address */}
          <Skeleton variant="text" width="60%" height={28} />
          <Skeleton variant="text" width="40%" height={20} />
          <Skeleton variant="text" width="70%" height={20} />
          <Skeleton variant="text" width="30%" height={20} />

          <Divider
            sx={{
              my: 1,
              borderStyle: "dashed",
              borderColor: "rgba(0, 0, 0, 0.2)",
            }}
          />

          {/* SubDetails rows */}
          {[...Array(2)].map((_, i) => (
            <Box
              key={i}
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Skeleton variant="text" width="50%" height={20} />
              <Skeleton variant="text" width="20%" height={20} />
            </Box>
          ))}

          <Divider
            sx={{
              my: 1,
              borderStyle: "dashed",
              borderColor: "rgba(0, 0, 0, 0.2)",
            }}
          />

          {/* Amount Paid */}
          <Box
            display="flex"
            justifyContent="space-between"
            flexWrap="wrap"
            alignItems="center"
          >
            <Skeleton variant="text" width="40%" height={24} />
            <Skeleton variant="text" width="20%" height={24} />
          </Box>

          {/* Chip Placeholder */}
          <Box
            mt={1}
            textAlign="center"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            <Skeleton variant="rounded" width={180} height={28} />
          </Box>
        </Box>
      </Card>

      {/* Footer */}
      <Grid container spacing={2} sx={{ py: 0.5, mt: 1 }}>
        <Grid size={{ xs: 3, sm: 4, md: 6 }}>
          <Skeleton variant="text" width="80%" height={20} />
          <Skeleton variant="text" width="60%" height={20} />
        </Grid>
        <Grid size={{ xs: 8, sm: 8, md: 6 }}>
          <Skeleton
            variant="rounded"
            width={160}
            height={40}
            sx={{ float: "right" }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default TicketCardSkeleton;
