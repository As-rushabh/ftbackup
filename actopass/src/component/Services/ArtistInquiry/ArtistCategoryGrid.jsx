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

const artistData = [
  { icon: <MusicNoteIcon fontSize="large" />, title: 'Reality Show Artists' },
  { icon: <MicIcon fontSize="large" />, title: 'Singers, Performers,\nEntertainers' },
  { icon: <EmojiEmotionsIcon fontSize="large" />, title: 'Anchors & Stand\nUp Comedians' },
  { icon: <SportsEsportsIcon fontSize="large" />, title: "DJ’s" },
  { icon: <AlbumIcon fontSize="large" />, title: 'Band' },
  { icon: <PublicIcon fontSize="large" />, title: 'International\nArtist' },
];

const ArtistCategoryGrid = () => {
  return (
    <Container sx={{ mt: 5 }}>
      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ display: 'flex', flexWrap: 'wrap' }}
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
                position: 'relative',
                height: 160,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                pl: 3,
                pr: 3,
              }}
              elevation={1}
            >
              <CardContent>
                <Box sx={{ mb: 2 }}>{item.icon}</Box>
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  whiteSpace="pre-line"
                >
                  {item.title}
                </Typography>
              </CardContent>
              <IconButton
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  right: 16,
                  backgroundColor: 'purple',
                  color: '#fff',
                  '&:hover': {
                    backgroundColor: '#6a1b9a',
                  },
                }}
              >
                <ArrowForwardIcon />
              </IconButton>
            </Card>
          </Box>
        ))}
      </Grid>
    </Container>
  );
};

export default ArtistCategoryGrid;


// import React from 'react'

// export default function ArtistCategoryGrid() {
//   return (
//     <div>
//       <CssBaseline />
//       <Container maxWidth="lg">
//         <ArtistTabs />
//       </Container>
//     </div>
//   );
// }
