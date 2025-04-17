import { Grid, Box, Typography } from "@mui/material";

const CityGrid = ({ allCities, onSelect }) => {
  return (
    <Grid container spacing={3} justifyContent="center">
      {allCities.map((city) => (
        <Grid
          item
          size={{ xs: 6, sm: 2, md: 2 }}
          key={city.name}
          textAlign="center"
        >
          <Box
            onClick={() => onSelect(city.name)}
            sx={{
              cursor: "pointer",
              transition: "0.3s",
              "&:hover img": { transform: "scale(1.1)" },
            }}
          >
            <img
              src={city.image}
              alt={city.name}
              width="50"
              height="50"
              style={{
                marginBottom: 0,
                transition: "transform 0.3s ease-in-out",
              }}
              onError={(e) => {
                e.target.src = "/assets/default-city.png";
              }}
            />
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#333",
              }}
            >
              {city.name}
            </Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default CityGrid;
