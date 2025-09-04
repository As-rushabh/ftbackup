import { Grid, Box, Typography } from "@mui/material";
import { images } from "../image";

const CityGrid = ({ allCities, onSelect }) => {
  return (
    <Grid container spacing={2} sx={{ mt: 3 }} justifyContent="space-between">
      {allCities.map((city) => (
        <Grid
          size={{ xs: 4, sm: 2, md: 2 }}
          key={city.name}
          textAlign="center"
        >
          <Box
            onClick={() => onSelect(city.name)}
            sx={{
              cursor: "pointer",
              transition: "0.3s",
              "&:hover img": { transform: "scale(1.1)" },
              "&:hover .namecity": { color: "#8466f1" },
              marginTop: "10px",
            }}
          >
            <img
              src={city.image || images.nofound}
              alt={city.name || "Image"}
              width="50"
              height="50"
              style={{
                marginBottom: 0,
                transition: "transform 0.3s ease-in-out",
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = images.nofound;
              }}
              loading="lazy"
            />
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#333",
              }}
              className="namecity"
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
