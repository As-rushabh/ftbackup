import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Skeleton,
  useTheme,
} from "@mui/material";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { MdCurrencyRupee } from "react-icons/md";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

const TicketSelector = ({
  ticketData,
  selectedTickets,
  setSelectedTickets,
  totalTickets,
  isLoading,
  selectedDate,
  selectedDates,
  selectedTime,
  isSeasonPass,
  /*  new */
  dateTimeData,
  selectedVenue,
  setSelectedTimeSlot,
}) => {
  const theme = useTheme();
  const [expandedTicket, setExpandedTicket] = useState(null);

  const venueEvents = React.useMemo(
    () => (dateTimeData || []).filter((e) => e.EventMasterid === selectedVenue),
    [dateTimeData, selectedVenue]
  );

  const dayIndexByDate = React.useMemo(() => {
    const sorted = [...venueEvents].sort((a, b) => {
      if (a.SRNO != null && b.SRNO != null) return a.SRNO - b.SRNO;
      return new Date(a.Time) - new Date(b.Time);
    });
    const map = new Map();
    sorted.forEach((e, idx) => map.set(e.EventDate, idx + 1));
    return map;
  }, [venueEvents]);

  const getTicketKey = (ticket) => {
    return `${ticket.Ticket_ID}`;
  };

  const addTicket = (ticket) => {
    const total = Object.values(selectedTickets).reduce(
      (sum, qty) => sum + qty,
      0
    );
    if (total < 10) {
      const ticketKey = getTicketKey(ticket);
      setSelectedTickets((prev) => ({
        ...prev,
        [ticketKey]: (prev[ticketKey] || 0) + 1,
      }));
    } else {
      enqueueSnackbar("You can select a maximum of 10 tickets.", {
        variant: "error",
      });
    }
  };

  const removeTicket = (ticket) => {
    const ticketKey = getTicketKey(ticket);
    setSelectedTickets((prev) => {
      const newQty = (prev[ticketKey] || 0) - 1;
      if (newQty <= 0) {
        const { [ticketKey]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [ticketKey]: newQty };
    });
  };

  useEffect(() => {
    let formattedDates = "";
    let formattedDays = "";

    if (Array.isArray(selectedDates) && selectedDates.length > 0) {
      const sortedDates = [...selectedDates].sort(
        (a, b) => new Date(a) - new Date(b)
      );

      formattedDates = sortedDates
        .map((d) =>
          new Date(d).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
          })
        )
        .join(", ");

      formattedDays = sortedDates
        .map((d) => `Day ${dayIndexByDate.get(d)}`)
        .join(", ");
    } else if (selectedDate) {
      formattedDates = new Date(selectedDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      formattedDays = `Day ${dayIndexByDate.get(selectedDate)}`;
    }
    setSelectedTimeSlot((prev) => ({
      ...prev,
      datesLine: formattedDates,
      daysLine: formattedDays,
      time: selectedTime,
    }));
  }, [
    selectedDates,
    selectedDate,
    selectedTime,
    dayIndexByDate,
    setSelectedTimeSlot,
  ]);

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
  if (!ticketData || ticketData.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography variant="h6" color="text.secondary" fontWeight={600}>
          No tickets available
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Please check again later.
        </Typography>
      </Box>
    );
  }
  return (
    <Stack spacing={2}>
      <Typography
        variant="h6"
        fontWeight="bold"
        textAlign="left"
        gutterBottom
        sx={{ color: theme.palette.text.primary }}
      >
        Select Ticket
      </Typography>

      <Typography
        variant="body2"
        sx={{ mt: 0, mb: 4 }}
        color={
          Object.values(selectedTickets).reduce((a, b) => a + b, 0) >= 10
            ? "error"
            : "text.secondary"
        }
      >
        {Object.values(selectedTickets).reduce((a, b) => a + b, 0) >= 10
          ? "You can select up to 10 tickets only."
          : "You can select a maximum of 10 tickets"}
      </Typography>

      {ticketData.map((ticket, index) => {
        const ticketKey = getTicketKey(ticket);
        const quantity = selectedTickets[ticketKey] || 0;
        const isAdded = quantity > 0;
        const isSoldOut = ticket.available <= 0;
        return (
          <Box
            key={ticketKey}
            display="flex"
            flexDirection={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "flex-start" }}
            gap={{ xs: 0, sm: 0 }}
            px={{ xs: 1.5, sm: 2 }}
            py={{ xs: 1, sm: 1.5 }}
            borderRadius={3}
            // bgcolor={
            //   quantity > 0
            //     ? `linear-gradient(135deg, ${theme.palette.primary.light}33, ${theme.palette.primary.dark}22)`
            //     : theme.palette.background.paper
            // }
            border={
              quantity > 0
                ? `2px solid ${theme.palette.primary.main}`
                : `1px solid ${theme.palette.divider}`
            }
            boxShadow={
              quantity > 0
                ? "0 4px 20px rgba(145, 85, 253, 0.2)"
                : "0 1px 5px rgba(0,0,0,0.05)"
            }
            sx={{
              transform: quantity > 0 ? "scale(1.015)" : "scale(1)",
              transition: "all 0.3s ease-in-out",
            }}
            bgcolor={
              isSoldOut
                ? theme.palette.action.disabledBackground
                : theme.palette.background.paper
            }
          >
            {/* Left */}
            <Box flexGrow={1} pr={{ xs: 0, sm: 2 }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                fontSize={{ xs: "0.95rem", sm: "1rem" }}
                color={isSoldOut ? "text.disabled" : "text.primary"}
              >
                {ticket?.name?.toUpperCase()}
              </Typography>

              {/* Price */}
              <Box
                display="flex"
                alignItems="center"
                mt={0.5}
                gap={{ xs: 0.5, sm: 0.25 }}
                flexWrap="wrap"
              >
                <Typography
                  variant="body1"
                  fontWeight={600}
                  color={isSoldOut ? "text.disabled" : "text.primary"}
                  display="flex"
                  alignItems="center"
                  fontSize={{ xs: "0.9rem", sm: "1rem" }}
                >
                  <MdCurrencyRupee
                    style={{ fontSize: "1rem", marginRight: 0.5 }}
                  />
                  {ticket.price?.toLocaleString("en-IN")}
                </Typography>

                {ticket.showOldPrice && (
                  <Typography
                    variant="body2"
                    sx={{
                      textDecoration: "line-through",
                      fontWeight: 500,
                      color: theme.palette.text.secondary,
                      opacity: 0.7,
                      display: "flex",
                      alignItems: "center",
                      fontSize: { xs: "0.8rem", sm: "0.9rem" },
                    }}
                  >
                    <MdCurrencyRupee
                      style={{ fontSize: "0.8rem", marginRight: 0.5 }}
                    />
                    {ticket.oldPrice?.toLocaleString("en-IN")}
                  </Typography>
                )}

                {/*  show only if no old price */}
                {!ticket.showOldPrice && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontSize={{ xs: "0.75rem", sm: "0.85rem" }}
                  >
                    / person
                  </Typography>
                )}

                {ticket.fastFilling && (
                  <Typography
                    variant="body2"
                    color={theme.palette.warning.main}
                    fontWeight={500}
                    ml={1}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    | Fast Filling – Limited seats left!
                  </Typography>
                )}
              </Box>

              {/* Date & Time */}
              {isSeasonPass !== "Season Pass" && (
                <Box mt={0.5} display="flex" flexDirection="column" gap={0.8}>
                  {Array.isArray(selectedDates) && selectedDates.length > 0 ? (
                    <Box display="flex" flexDirection="column" gap={0.5}>
                      {[...selectedDates]
                        .sort((a, b) => new Date(a) - new Date(b))
                        .map((d) => {
                          const dayIndex = dayIndexByDate.get(d);
                          const formattedDate = new Date(d).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          );
                          return (
                            <Typography
                              key={d}
                              variant="caption"
                              color="text.secondary"
                              sx={{ display: "flex", alignItems: "center" }}
                            >
                              <CalendarMonthIcon
                                sx={{
                                  fontSize: 16,
                                  color: "text.secondary",
                                  verticalAlign: "middle",
                                  mr: 0.5,
                                }}
                              />
                              {dateTimeData.length > 1
                                ? ` Day ${dayIndex} – ${formattedDate}`
                                : `${formattedDate}`}
                            </Typography>
                          );
                        })}
                    </Box>
                  ) : selectedDate ? (
                    <Box display="flex" alignItems="center" gap={0.8}>
                      <CalendarMonthIcon
                        sx={{
                          fontSize: 16,
                          color: "text.secondary",
                          verticalAlign: "middle",
                        }}
                      />
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "flex", alignItems: "center" }}
                      >
                        {new Date(selectedDate).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </Typography>
                    </Box>
                  ) : null}

                  {selectedTime && (
                    <Box display="flex" alignItems="center" gap={0.8}>
                      <AccessTimeIcon
                        sx={{
                          fontSize: 16,
                          color: "text.secondary",
                          verticalAlign: "middle",
                        }}
                      />
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "flex", alignItems: "center" }}
                      >
                        {selectedTime}
                      </Typography>
                    </Box>
                  )}
                </Box>
              )}

              {/* Ticket Details Accordion */}
              {ticket.SubDetails?.length > 0 && (
                <Accordion
                  elevation={0}
                  disableGutters
                  square
                  expanded={expandedTicket === ticket.name}
                  onChange={() =>
                    setExpandedTicket(
                      expandedTicket === ticket.name ? null : ticket.name
                    )
                  }
                  sx={{
                    mt: 0.5,
                    bgcolor: theme.palette.background.default,
                    "&:before": { display: "none" },
                    "& .MuiAccordionSummary-root": {
                      minHeight: 32,
                      padding: 0,
                    },
                    "& .MuiAccordionDetails-root": {
                      p: 0,
                      mt: 0.5,
                    },
                  }}
                >
                  <AccordionSummary>
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={0.5}
                      sx={{ cursor: "pointer" }}
                    >
                      <ConfirmationNumberIcon
                        sx={{
                          fontSize: 18,
                          color: theme.palette.primary.dark,
                        }}
                      />
                      <Typography
                        fontSize="0.85rem"
                        fontWeight={600}
                        color={theme.palette.primary.dark}
                      >
                        View Ticket Details
                      </Typography>
                      {expandedTicket === ticket.name ? (
                        <ExpandLessIcon
                          sx={{
                            fontSize: 18,
                            color: theme.palette.primary.dark,
                          }}
                        />
                      ) : (
                        <ExpandMoreIcon
                          sx={{
                            fontSize: 18,
                            color: theme.palette.primary.dark,
                          }}
                        />
                      )}
                    </Box>
                  </AccordionSummary>

                  <AccordionDetails>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                      {ticket.SubDetails.map((detail, idx) => (
                        <Typography
                          key={idx}
                          variant="body2"
                          component="li"
                          sx={{
                            color: theme.palette.text.primary,
                            mb: 0.5,
                            lineHeight: 1.4,
                            listStyleType: "disc",
                          }}
                        >
                          {detail.TicketTypeDeatils}
                        </Typography>
                      ))}
                    </ul>
                  </AccordionDetails>
                </Accordion>
              )}

              {quantity > 0 && (
                <Typography
                  variant="body2"
                  component="div"
                  fontWeight={500}
                  color={theme.palette.primary.main}
                  mt={0.5}
                >
                  {quantity} Ticket{quantity > 1 ? "s" : ""} | Total:{" "}
                  <MdCurrencyRupee
                    style={{ fontSize: "0.8rem", verticalAlign: "middle" }}
                  />
                  {(ticket.price * quantity).toLocaleString("en-IN")}
                </Typography>
              )}
            </Box>

            {/* Right */}
            <Box
              display="flex"
              alignItems="center"
              justifyContent={{ xs: "flex-start", sm: "center" }}
              px={{ xs: 0, sm: 2 }}
              py={{ xs: 1, sm: 1.5 }}
              borderRadius={2}
              sx={{
                border: isSoldOut ? "1px solid #f2abab" : "none",
              }}
            >
              {isSoldOut ? (
                <Typography color="error" fontWeight={600}>
                  Sold Out
                </Typography>
              ) : !isAdded ? (
                <Button
                  variant="contained"
                  onClick={() => addTicket(ticket)}
                  sx={{
                    backgroundColor: theme.palette.primary.main,
                    color: "#fff",
                    borderRadius: "20px",
                    textTransform: "none",
                    px: { xs: 2, sm: 3 },
                    py: { xs: 0.5, sm: 1 },
                    fontWeight: 600,
                    "&:hover": {
                      backgroundColor: theme.palette.primary.dark,
                    },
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
                    onClick={() => removeTicket(ticket)}
                    sx={{
                      width: 28,
                      height: 28,
                      minWidth: 28,
                      borderRadius: "50%",
                      borderColor: theme.palette.primary.main,
                      color: theme.palette.primary.main,
                      fontWeight: "bold",
                      padding: 0,
                      lineHeight: 1,
                      "&:hover": {
                        borderColor: theme.palette.primary.dark,
                        backgroundColor: theme.palette.primary.contrastText,
                      },
                    }}
                  >
                    −
                  </Button>

                  <Typography fontWeight={600}>{quantity}</Typography>

                  <Button
                    variant="outlined"
                    onClick={() => addTicket(ticket)}
                    sx={{
                      width: 28,
                      height: 28,
                      minWidth: 28,
                      borderRadius: "50%",
                      borderColor: theme.palette.primary.main,
                      color: theme.palette.primary.main,
                      fontWeight: "bold",
                      padding: 0,
                      lineHeight: 1,
                      "&:hover": {
                        borderColor: theme.palette.primary.dark,
                        backgroundColor: theme.palette.primary.contrastText,
                      },
                    }}
                    disabled={
                      quantity >= 10 ||
                      totalTickets >= 10 ||
                      quantity >= ticket.available
                    }
                  >
                    +
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        );
      })}
    </Stack>
  );
};

export default TicketSelector;
