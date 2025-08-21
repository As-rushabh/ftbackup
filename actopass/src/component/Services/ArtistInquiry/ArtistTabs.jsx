import { useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import artistsData from "../ArtistInquiry/artists";
import ArtistCard from "../ArtistInquiry/ArtistCard";

const ArtistTabs = () => {
  const [selected, setSelected] = useState("ALL");

  const uniqueCategories = [
    "ALL",
    ...new Set(artistsData.map((artist) => artist.category)),
  ];

  const filteredArtists =
    selected === "ALL"
      ? artistsData
      : artistsData.filter((artist) => artist.category === selected);

  return (
    <Box p={4}>
      <Typography variant="h6" align="center" fontWeight="bold" mb={3} gutterBottom>
        Artists
      </Typography>

      <Box
        display="flex"
        justifyContent="center"
        flexWrap="wrap"
        gap={2}
        mb={4}
      >
        {uniqueCategories.map((cat) => (
          <Button
            key={cat}
            variant={selected === cat ? "contained" : "outlined"}
            onClick={() => setSelected(cat)}
            sx={{ borderRadius: 5, minWidth: 100 }}
          >
            {cat}
          </Button>
        ))}
      </Box>

      <Grid container spacing={3} justifyContent="center">
        {filteredArtists.map((artist) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={artist.id}>
            <ArtistCard artist={artist} />
          </Grid>
        ))}
      </Grid>

      {/* <Box mt={4} textAlign="center">
        <Button variant="contained" color="secondary">
          See All
        </Button>
      </Box> */}
    </Box>
  );
};

export default ArtistTabs;
