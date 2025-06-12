import React from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import Skeleton from "@mui/material/Skeleton";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { MdCurrencyRupee } from "react-icons/md";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const TicketSelector = ({
  ticketData,
  selectedTickets,
  setSelectedTickets,
  totalTickets,
  isLoading,
  selectedDate,
  selectedTime,
}) => {
  // Add ticket handler with max total 10 tickets
  const addTicket = (ticketName) => {
    const total = Object.values(selectedTickets).reduce(
      (sum, qty) => sum + qty,
      0
    );
    if (total < 10) {
      setSelectedTickets((prev) => ({
        ...prev,
        [ticketName]: (prev[ticketName] || 0) + 1,
      }));
    } else {
      alert("You can select a maximum of 10 tickets.");
    }
  };

  // Remove ticket handler
  const removeTicket = (ticketName) => {
    setSelectedTickets((prev) => {
      const newQty = (prev[ticketName] || 0) - 1;
      if (newQty <= 0) {
        const { [ticketName]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [ticketName]: newQty,
      };
    });
  };

  if (isLoading) {
    return (
      <Stack spacing={2}>
        {[...Array(3)].map((_, i) => (
          <Skeleton
            key={i}
            variant="rectangular"
            height={100}
            sx={{ borderRadius: 2 }}
          />
        ))}
      </Stack>
    );
  }

  return (
    <>
      <Stack spacing={2}>
        {/* Move this block outside the map */}
        <Typography variant="h6" fontWeight="bold">
          Select Ticket
        </Typography>

        <Typography
          variant="body2"
          color={selectedTickets.length >= 10 ? "error" : "text.secondary"}
        >
          {selectedTickets.length >= 10
            ? "You can select up to 10 tickets only."
            : "You can select a maximum of 10 tickets"}
        </Typography>

        {/* Ticket list rendering */}
        {ticketData.map((ticket) => {
          // ... keep the rest of your logic as is
        })}
      </Stack>
      <Stack spacing={2} mt={2}>
        {ticketData.map((ticket, index) => {
          const quantity = selectedTickets[ticket.name] || 0;
          const isAdded = quantity > 0;
          return (
            <React.Fragment key={ticket.name || index}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="flex-start"
                px={2}
                py={1.5}
                borderRadius={2}
                boxShadow="0 2px 6px rgba(0, 0, 0, 0.06)"
                bgcolor="#fafafa"
                border="1px solid #e0e0e0"
              >
                {/* Left Section */}
                <Box flexGrow={1} pr={2}>
                  <Typography fontWeight="bold" color="#212121">
                    {ticket?.name?.toUpperCase()}
                  </Typography>

                  {/* Ticket Price and Fast Filling */}
                  <Box display="flex" alignItems="center" mt={0.5}>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                      component="span"
                    >
                      <MdCurrencyRupee
                        style={{
                          fontSize: "1rem",
                          marginRight: 4,
                          verticalAlign: "middle",
                        }}
                      />
                      {ticket.price.toLocaleString("en-IN")} / person
                    </Typography>
                    {ticket.fastFilling && (
                      <Typography
                        variant="body2"
                        color="#ff5722"
                        ml={1}
                        fontWeight={500}
                      >
                        | Fast Filling
                      </Typography>
                    )}
                  </Box>
                  {/* Date and Time */}
                  {(selectedDate || selectedTime) && (
                    <Box mt={0.5} display="flex" alignItems="center">
                      {selectedDate?.length > 0 && (
                        <Box display="flex" alignItems="center" mr={1}>
                          <CalendarMonthIcon
                            sx={{
                              fontSize: 14,
                              color: "text.secondary",
                              mr: 0.5,
                            }}
                          />
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            component="span"
                          >
                            {selectedDate?.toString()}
                          </Typography>
                        </Box>
                      )}
                      {selectedTime && (
                        <Box display="flex" alignItems="center">
                          <AccessTimeIcon
                            sx={{
                              fontSize: 14,
                              color: "text.secondary",
                              mr: 0.5,
                            }}
                          />
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            component="span"
                          >
                            {selectedTime}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  )}

                  {/* Accordion for SubDetails */}
                  {ticket.SubDetails?.length > 0 && (
                    <Accordion
                      elevation={0}
                      sx={{
                        mt: 0,
                        bgcolor: "#f9f9f9",
                        "&:before": { display: "none" },
                        "& .MuiAccordionSummary-root": {
                          minHeight: 40,
                          px: 0,
                        },
                        "& .MuiAccordionDetails-root": { p: 0 },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={false}
                        sx={{
                          px: 1,
                          "& .MuiAccordionSummary-content": {
                            margin: 0,
                            fontSize: "0.85rem",
                            fontWeight: 600,
                            color: "#8e24aa",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          },
                        }}
                      >
                        <Box display="flex" alignItems="center" gap={1}>
                          <ConfirmationNumberIcon
                            sx={{ fontSize: "1rem", color: "#d81b60" }}
                          />
                          <Typography
                            component="span"
                            sx={{
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              color: "#8e24aa",
                            }}
                          >
                            View Ticket Details
                          </Typography>
                          <ExpandMoreIcon
                            sx={{ fontSize: "1rem", color: "#8e24aa" }}
                          />
                        </Box>
                      </AccordionSummary>

                      <AccordionDetails>
                        <ul style={{ margin: 0, paddingLeft: 16 }}>
                          {ticket.SubDetails.map((detail, idx) => (
                            <li
                              key={idx}
                              style={{
                                fontSize: "0.85rem",
                                color: "#444",
                                marginBottom: 6,
                                lineHeight: 1.5,
                                listStyleType: "disc",
                              }}
                            >
                              {detail.TicketTypeDeatils}
                            </li>
                          ))}
                        </ul>
                      </AccordionDetails>
                    </Accordion>
                  )}

                  {/* Per-ticket total */}
                  {quantity > 0 && (
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="#a84fff"
                      mt={0.5}
                    >
                      {quantity} Ticket{quantity > 1 ? "s" : ""} | Total:{" "}
                      <MdCurrencyRupee
                        style={{
                          fontSize: "0.8rem",
                          verticalAlign: "middle",
                        }}
                      />
                      {(ticket.price * quantity).toLocaleString("en-IN")}
                    </Typography>
                  )}
                </Box>

                {/* Right-side Buttons */}
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  px={2}
                  py={1.5}
                  borderRadius={2}
                  bgcolor="#fafafa"
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    border: ticket.isSoldOut ? "1px solid #f2abab" : "none",
                    boxShadow: ticket.isSoldOut
                      ? "0 2px 10px rgba(255, 0, 0, 0.3)"
                      : "none",
                  }}
                >
                  {ticket.isSoldOut ? (
                    <Typography color="error" fontWeight={600}>
                      Sold Out
                    </Typography>
                  ) : !isAdded ? (
                    <Button
                      variant="contained"
                      onClick={() => addTicket(ticket.name)}
                      sx={{
                        backgroundColor: "#a84fff",
                        color: "#fff",
                        borderRadius: "20px",
                        textTransform: "none",
                        px: 3,
                        py: 1,
                        fontWeight: 600,
                        "&:hover": { backgroundColor: "#922edf" },
                      }}
                      disabled={
                        quantity >= 10 ||
                        totalTickets >= 10 ||
                        quantity >= ticket.available
                      }
                    >
                      Add
                    </Button>
                  ) : (
                    <Box display="flex" alignItems="center" gap={1}>
                      <Button
                        variant="outlined"
                        onClick={() => removeTicket(ticket.name)}
                        aria-label={`Remove one ${ticket.name} ticket`}
                        disabled={quantity <= 0}
                        sx={{
                          width: 28,
                          height: 28,
                          minWidth: 28,
                          borderRadius: "50%",
                          borderColor: "#a84fff",
                          color: "#a84fff",
                          fontWeight: "bold",
                          padding: 0,
                          lineHeight: 1,
                          "&:hover": {
                            borderColor: "#922edf",
                            backgroundColor: "#f3e5f5",
                          },
                        }}
                      >
                        −
                      </Button>

                      <Typography fontWeight={600}>{quantity}</Typography>

                      <Button
                        variant="outlined"
                        onClick={() => addTicket(ticket.name)}
                        aria-label={`Add one ${ticket.name} ticket`}
                        disabled={
                          quantity >= 10 ||
                          totalTickets >= 10 ||
                          quantity >= ticket.available
                        }
                        sx={{
                          width: 28,
                          height: 28,
                          minWidth: 28,
                          borderRadius: "50%",
                          borderColor: "#a84fff",
                          color: "#a84fff",
                          fontWeight: "bold",
                          padding: 0,
                          lineHeight: 1,
                          "&:hover": {
                            borderColor: "#922edf",
                            backgroundColor: "#f3e5f5",
                          },
                        }}
                      >
                        +
                      </Button>
                    </Box>
                  )}
                </Box>
              </Box>
            </React.Fragment>
          );
        })}
      </Stack>
    </>
  );
};

export default TicketSelector;
