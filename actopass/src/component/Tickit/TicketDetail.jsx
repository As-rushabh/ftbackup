import {
  Container,
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Divider,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
} from "@mui/material";
import React from "react";
import { images } from "../image";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import NearMeIcon from '@mui/icons-material/NearMe';

export default function TicketDetail() {
  return (
    <div>
      <Container sx={{ py: 4,  }}>
        <Card
        sx={{
            display: "flex",
            flexDirection: "column", // Stack image and content vertically
            width: "100%",
            maxWidth: '400px',
            m: '0 auto',
            borderRadius: 2,
            boxShadow: "rgb(237, 234, 234) 0px 0px 0px 4px outset",
            gap: "20px",
            p: 2,
            mt: 5,
            position: "relative",
            
        }}
        >
        {/* Content container */}
        <Box sx={{ display: "flex", flexDirection: "row", gap: "20px", flexWrap: "wrap" }}>
            {/* Image Section */}
            <CardMedia
            component="img"
            sx={{
                width: "35%", // Smaller image size
                height: "auto",
                borderRadius: 2,
                objectFit: "cover",
                aspectRatio: "2 / 3",
                maxWidth: "150px", // Maximum width for the image
                minWidth: "120px", // Minimum width for responsiveness
            }}
            image={images.eventsponsors}
            alt="Event Poster"
            />

            {/* Content Section */}
            <Box
            sx={{
                flex: 1, // Content takes the remaining space
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderLeft: "2px dashed rgb(229, 229, 229)",
                width: "100%",
            }}
            >
            <CardContent sx={{ flex: 1, px: 2, py: 0 }}>
                <Box display="flex" justifyContent="space-between" flexWrap="wrap">
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h6">Navratri</Typography>

                    <Typography variant="body2" mt={1}>
                    11 May 2025 | 10:00 PM
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Surat
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        <Link
                            href="https://www.google.com/maps?q=Surat"
                            target="_blank"
                            display='flex'
                            alignItems='center'
                            
                            rel="noopener noreferrer"
                            sx={{ color: "purple", textDecoration: "underline"}}
                        >
                            Location
                            <NearMeIcon sx={{ fontSize: 16, ml: 0.5 }}/>
                        </Link>
                    </Typography>
                </Box>

                </Box>




            </CardContent>
            </Box>
        </Box>

        {/* Accordion Section Below Image and Content */}
        <Accordion defaultExpanded={true} sx={{ border: '1px solid #edeaea', boxShadow: 'none', borderRadius: '5px' }}>
        <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
        >
            <Box sx={{ my: 1}}>
            <Typography variant="body1" color="text.secondary" fontWeight="bold">
                1 Ticket(s)
            </Typography>
            <Typography variant="h5" fontWeight="bold">
                Gold
            </Typography>
            
            <Typography variant="body1" color="text.secondary">
                Booking ID: G12345678
            </Typography>
            {/* Moved Badge Section */}
            <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                <Chip label="1 Available" color="success" size="small" />
                <Chip label="0 Scanned" color="error" size="small" />
                <Chip label="1 Total" color="primary" size="small" />
            </Box>
            </Box>
        </AccordionSummary>
        <AccordionDetails> 
            <Divider
            sx={{
                my: 1,
                borderStyle: "dashed",
                borderColor: "rgba(0, 0, 0, 0.2)",
            }}
            />

            <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="subtitle1">Total Price</Typography>
            <Typography
                variant="subtitle1"
                fontWeight="bold"
                display="flex"
                alignItems="center"
            >
                <CurrencyRupeeIcon sx={{ fontSize: 16 }} />310.80
            </Typography>
            </Box>

            {/* QR Code */}
            <Box mt={3} mb={3} display="flex" justifyContent="center" >
            <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=Ticket_G12345678"
                alt="QR Code"
                style={{ width: 100, height: 100 }}
            />
            </Box>
        </AccordionDetails>
        </Accordion>
        <Accordion defaultExpanded={true} sx={{ border: '1px solid #edeaea', boxShadow: 'none', borderRadius: '5px' }}>
        <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
        >
            <Box sx={{ my: 1}}>
            <Typography variant="body1" color="text.secondary" fontWeight="bold">
                1 Ticket(s)
            </Typography>
            <Typography variant="h5" fontWeight="bold">
                Gold
            </Typography>
            
            <Typography variant="body1" color="text.secondary">
                Booking ID: G12345678
            </Typography>
            {/* Moved Badge Section */}
            <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                <Chip label="1 Available" color="success" size="small" />
                <Chip label="0 Scanned" color="error" size="small" />
                <Chip label="1 Total" color="primary" size="small" />
            </Box>
            </Box>
        </AccordionSummary>
        <AccordionDetails> 
            <Divider
            sx={{
                my: 1,
                borderStyle: "dashed",
                borderColor: "rgba(0, 0, 0, 0.2)",
            }}
            />

            <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="subtitle1">Total Price</Typography>
            <Typography
                variant="subtitle1"
                fontWeight="bold"
                display="flex"
                alignItems="center"
            >
                <CurrencyRupeeIcon sx={{ fontSize: 16 }} />310.80
            </Typography>
            </Box>

            {/* QR Code */}
            <Box mt={3} mb={3} display="flex" justifyContent="center" >
            <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=Ticket_G12345678"
                alt="QR Code"
                style={{ width: 100, height: 100 }}
            />
            </Box>
        </AccordionDetails>
        </Accordion>
        </Card>
      </Container>
    </div>
  );
}
