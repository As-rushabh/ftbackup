import React from 'react';
import { Box, Typography, Button } from '@mui/material';
// importing images
import listbg from "/src/images/ListOurEvents/back.png";
import leftimage from "/src/images/ListOurEvents/left_asset.png";
import rightimage from "/src/images/ListOurEvents/right_assets.png";

export default function MainSection() {
  return (
    <Box
      sx={{
        pt: 0,
        position: 'relative',
        height: '80vh',
        width: '100%',
        backgroundImage: `url(${listbg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        backgroundRepeat: 'no-repeat',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: '#fff',

        // px: 2,
      }}
    >
      {/* Center Content */}
      <Box>
        <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 1, color: 'black' }}>
          SIMPLIFYING EVENTS, <br />MAXIMIZING GROWTH 
        </Typography>
        <Typography variant="h5" sx={{ mb: 3, color: 'black'  }}>
          Boost ticket sales and attendee engagement with Actopass,<br/>powered by smart AI & seamless UI, <br />designed for the india's fastest-growing event economy.
        </Typography>
        <Button variant="contained" color="primary">
          Click Me
        </Button>
      </Box>

      {/* Bottom Left Image */}
      <Box
        component="img"
        src={leftimage} // Change to your image path
        alt="Bottom Left"
        sx={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          width: 500,
          height: 'auto',
        }}
      />

      {/* Bottom Right Image */}
      <Box
        component="img"
        src={rightimage} // Change to your image path
        alt="Bottom Right"
        sx={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          width: 500,
          height: 'auto',
        }}
      />
    </Box>
  );
}
