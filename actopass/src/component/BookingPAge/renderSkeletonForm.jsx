import { Skeleton } from "@mui/material";
import { Box, Grid } from "@mui/material";
const renderSkeletonForm = () => {
  return [0, 1].map((formIndex) => (
    <Box
      key={formIndex}
      sx={{
        border: "1.5px solid #e0e0e0",
        borderRadius: "12px",
        p: 4,
        mb: 5,
      }}
    >
      <Skeleton variant="text" width="30%" height={40} sx={{ mb: 3 }} />

      <Grid container spacing={3}>
        {[...Array(4)].map((_, fieldIndex) => (
          <Grid item size={{ xs: 12, md: 6 }} key={fieldIndex}>
            <Skeleton variant="text" width="80%" height={30} sx={{ mb: 1 }} />
            <Skeleton variant="rectangular" width="100%" height={40} />
          </Grid>
        ))}
      </Grid>
    </Box>
  ));
};

export default renderSkeletonForm;
