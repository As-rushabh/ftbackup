import React from 'react';
import Events from '../../component/Eventsection/Events';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import listbgprint from "/src/images/Services/printingservice/firstbannersection.png";
import listbgMobileprint from "/src/images/Services/printingservice/firstbannersection.png";

export default function PrintingService() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Printing page titles
  const textone = "Event ticket printing services";

  return (
    <div>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            minHeight: 'auto',
            backgroundImage: `url(${isMobile ? listbgMobileprint : listbgprint})`, // You can change this
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            overflow: 'hidden',
            boxShadow: 3,
            my: 4,
            px: 2,
            py: 11
          }}
        >
          <Box
            sx={{
              flex: 1,
              // bgcolor: 'rgba(0, 0, 0, 0.7)',
              display: 'flex',
              justifyContent: 'flexStart',
              alignItems: 'center',
              px: 4,
              py: isMobile ? 4 : 0,
            }}
          >
            <Typography variant="body1" sx={{ color: '#fff', maxWidth: 500 }}>
              Print designs appear on printed media like business cards, billboards or brochures
              rather than digital spaces like websites. Just like digital designs, the goal of print
              design is to use visual graphics to communicate a specific message to viewers.
            </Typography>
          </Box>

          
        </Box>
      </Container>
            
      <Container>

        {textone}

      </Container>
    </div>
  );
}

