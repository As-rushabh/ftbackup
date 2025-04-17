import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function MainSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        height: '100vh',
        backgroundImage: 'url(/your-background.jpg)', // Change this to your image path
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: '#fff',
        px: 2,
      }}
    >
      {/* Center Content */}
      <Box>
        <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 1 }}>
          Your Heading
        </Typography>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Your Subheading Goes Here
        </Typography>
        <Button variant="contained" color="primary">
          Click Me
        </Button>
      </Box>

      {/* Bottom Left Image */}
      <Box
        component="img"
        src="/left-image.png" // Change to your image path
        alt="Bottom Left"
        sx={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          width: 100,
          height: 'auto',
        }}
      />

      {/* Bottom Right Image */}
      <Box
        component="img"
        src="/right-image.png" // Change to your image path
        alt="Bottom Right"
        sx={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          width: 100,
          height: 'auto',
        }}
      />
    </Box>
  );
}
