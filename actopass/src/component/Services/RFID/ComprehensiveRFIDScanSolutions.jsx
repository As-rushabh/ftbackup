import React from 'react'
import { Container, Box, Typography, Button, useTheme, useMediaQuery } from '@mui/material';

import { images } from '../../image';

export default function ComprehensiveRFIDScanSolutions() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="lg" sx={{ pt: 3, pb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        {/* Left Content */}
        <Box
          sx={{
            width: { xs: '100%', md: '45%' },
            textAlign: 'left',
            mb: isMobile ? 0 : 0, // no margin on mobile
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Comprehensive RFID Scan Solutions
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, color: '#555' }}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </Typography>
          <Button variant="outlined">Chat with Us</Button>
        </Box>

        {/* Right Image */}
        <Box
          sx={{
            width: { xs: '100%', md: '45%' },
            textAlign: isMobile ? 'center' : 'right',
            mt: isMobile ? 2 : 0, // optional spacing below text only for mobile
          }}
        >
          <Box
            component="img"
            src={images.comprehensiverfidscansolutions}
            alt="Ticket Sample"
            sx={{
              maxWidth: '100%',
              height: 'auto',
            }}
          />
        </Box>
      </Box>
    </Container>
  );
}
