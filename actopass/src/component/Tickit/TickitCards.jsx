import {
  Box,
  Card,
  CardMedia,
  Typography,
  Grid,
  Divider,
  Button,
  Container,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import EventSeatIcon from "@mui/icons-material/EventSeat";

const TicketCard = ({ ticket }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Container maxWidth="md">
      <Card
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          p: 2,
          mb: 3,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: "#fff",
        }}
      >
        <CardMedia
          component="img"
          image={ticket.poster}
          alt={ticket.title}
          sx={{
            width: isMobile ? "100%" : 100,
            height: isMobile ? 200 : 140,
            borderRadius: 1,
            mb: isMobile ? 2 : 0,
            mr: isMobile ? 0 : 2,
            objectFit: "cover",
          }}
        />
        <Box sx={{ flex: 1 }}>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight="bold">
                {ticket.title}{" "}
                <Typography component="span" fontSize="14px">
                  ({ticket.format})
                </Typography>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {ticket.dateTime}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {ticket.venue}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" alignItems="center" mt={1}>
                <EventSeatIcon sx={{ fontSize: 18, mr: 1 }} />
                <Typography fontSize="14px" fontWeight="500">
                  {ticket.seats}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} mt={1}>
              <Typography variant="body2">Screen: {ticket.screen}</Typography>
              <Typography variant="body2">
                Quantity: {ticket.quantity}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 1 }} />
              <Box
                display="flex"
                justifyContent="space-between"
                flexWrap="wrap"
              >
                <Box>
                  <Typography fontSize="14px">Ticket Price</Typography>
                  <Typography fontSize="14px">Discount</Typography>
                  <Typography fontSize="14px">Convenience Fee</Typography>
                </Box>
                <Box textAlign="right">
                  <Typography fontSize="14px">₹ {ticket.price}</Typography>
                  <Typography fontSize="14px">₹ {ticket.discount}</Typography>
                  <Typography fontSize="14px">₹ {ticket.fee}</Typography>
                </Box>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Typography variant="h6" fontWeight="bold">
                Amount Paid: ₹ {ticket.total}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography fontSize="13px" color="text.secondary">
                Payment Method: {ticket.paymentMethod}
              </Typography>
              <Typography fontSize="13px" color="text.secondary">
                Booking ID: {ticket.bookingId}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Box
                display="flex"
                justifyContent={isMobile ? "center" : "flex-start"}
                mt={2}
              >
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  sx={{ borderRadius: 2 }}
                >
                  View Booking Info
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Card>
    </Container>
  );
};

export default TicketCard;
