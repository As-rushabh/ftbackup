import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import listbgprint from "/src/images/Services/printingservice/firstbannersection.png";
import listbgMobileprint from "/src/images/Services/printingservice/firstbannersection.png";
import Belt from '../../component/Services/Printingservices/Belt';
import InvitationBoxPrinting from '../../component/Services/Printingservices/InvitationBoxPrinting';
import PrintOfTickets from '../../component/Services/Printingservices/PrintOfTickets';
import Marketing from '../../component/Services/Printingservices/Marketing';
import Cap from '../../component/Services/Printingservices/Cap.JSX';
import Brochures from '../../component/Services/Printingservices/Brochures';
import Hoardings from '../../component/Services/Printingservices/Hoardings';
import MagazinesAndNewspapers from '../../component/Services/Printingservices/MagazinesAndNewspapers';
import Stationary from '../../component/Services/Printingservices/Stationary';

export default function PrintingService() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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


      {/* Belt Section Start */}
        <Belt />
      {/* Belt Section End */}

      {/* Invitation Box Printing Section Start */}
        <InvitationBoxPrinting />
      {/* Invitation Box Printing Section End */}

      {/* Print of tickets Section Start */}
        <PrintOfTickets />
      {/* Print of tickets Section End */}

      {/* Marketing Section Start */}
        <Marketing />
      {/* Marketing Section End */}

      {/* Cap Section Start */}
        <Cap />
      {/* Cap Section End */}

      {/* Brochures Section Start */}
        <Brochures />
      {/* Brochures Section End */}

      {/* Brochures Section Start */}
        <Hoardings />
      {/* Brochures Section End */}

      {/* Magazines And Newspapers Section Start */}
        <MagazinesAndNewspapers />
      {/* Magazines And Newspapers Section End */}

      {/* Stationary Section Start */}
        <Stationary />
      {/* Stationary Section End */}
    </div>
  );
}

