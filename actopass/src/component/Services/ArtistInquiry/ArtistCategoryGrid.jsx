import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Container,
} from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import MicIcon from '@mui/icons-material/Mic';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import AlbumIcon from '@mui/icons-material/Album';
import PublicIcon from '@mui/icons-material/Public';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';

const artistData = [
  {
    icon: <MusicNoteIcon fontSize="large" />,
    title: "Reality Show Artists",
    link: "https://wa.me/919898953581?text=Hi%20I%20am%20interested%20in%20Reality%20Show%20Artists",
  },
  {
    icon: <MicIcon fontSize="large" />,
    title: "Singers, Performers,\nEntertainers",
    link: "https://wa.me/919898953581?text=Hi%20I%20am%20interested%20in%20Singers",
  },
  {
    icon: <EmojiEmotionsIcon fontSize="large" />,
    title: "Anchors & Stand\nUp Comedians",
    link: "https://wa.me/919898953581?text=Hi%20I%20am%20interested%20in%20Anchors",
  },
  {
    icon: <SportsEsportsIcon fontSize="large" />,
    title: "DJ’s",
    link: "https://wa.me/919898953581?text=Hi%20I%20am%20interested%20in%20DJs",
  },
  {
    icon: <AlbumIcon fontSize="large" />,
    title: "Band",
    link: "https://wa.me/919898953581?text=Hi%20I%20am%20interested%20in%20Band",
  },
  {
    icon: <PublicIcon fontSize="large" />,
    title: "International\nArtist",
    link: "https://wa.me/919898953581?text=Hi%20I%20am%20interested%20in%20International%20Artist",
  },
];


const ArtistCategoryGrid = () => {
  return (
    <Container sx={{ mt: 5 }}>
      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ display: "flex", flexWrap: "wrap" }}
      >
        {artistData.map((item, index) => (
          <Box
            key={index}
            sx={{
              width: 300,
              m: 1,
            }}
          >
            <Card
              sx={{
                borderRadius: 4,
                p: 2,
                position: "relative",
                height: 160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                pl: 3,
                pr: 3,
              }}
              elevation={1}
            >
              <CardContent>
                <Box sx={{ mb: 2 }}>{item.icon}</Box>
                <Typography
                  variant="body1"
                  fontWeight="bold"
                  whiteSpace="pre-line"
                >
                  {item.title}
                </Typography>
              </CardContent>

              <Link
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <IconButton
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    right: 16,
                    backgroundColor: "purple",
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "#6a1b9a",
                    },
                  }}
                >
                  <ArrowForwardIcon />
                </IconButton>
              </Link>
            </Card>
          </Box>
        ))}
      </Grid>
    </Container>
  );
};

export default ArtistCategoryGrid;


