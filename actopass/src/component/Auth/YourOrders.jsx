import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Container,
  Skeleton,
  Button,
} from "@mui/material";
import TicketCard from "../Tickit/TickitCards";
import HistoryIcon from "@mui/icons-material/History";
import { useGetUserTicketsQuery } from "../../Redux/Apislice/TickitSlice";
import { setUser } from "../../Redux/Slice/Authslice";
import { skipToken } from "@reduxjs/toolkit/query";

export default function YourOrders() {
  const [tabValue, setTabValue] = useState(0);
  const [pageIndex, setPageIndex] = useState(1);
  const pageCount = 100;

  const [allTickets, setAllTickets] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const storedUser = user || JSON.parse(localStorage.getItem("user")) || {};
    if (storedUser?.MobileNo) {
      setMobile(storedUser.MobileNo);
      dispatch(setUser(storedUser));
    }
  }, [dispatch]);

  // Query API
  const {
    data: tickets,
    isLoading,
    isFetching,
  } = useGetUserTicketsQuery(
    mobile
      ? {
          mobile,
          type: tabValue === 0 ? "Upcoming" : "History",
          // pageIndex,
          // pageCount,
        }
      : skipToken,
    { refetchOnMountOrArgChange: true }
  );
  console.log("tickets", tickets);

  // Append new data to allTickets
  useEffect(() => {
    if (tickets) {
      if (pageIndex === 1) {
        setAllTickets(tickets);
      } else {
        setAllTickets((prev) => [...prev, ...tickets]);
      }
      setHasMore(tickets.length === pageCount);
    }
  }, [tickets]);

  // Handle tab change
  const handleChange = (event, newValue) => {
    setTabValue(newValue);
    setPageIndex(1);
    setAllTickets([]);
  };

  const renderTickets = () => {
    if (isLoading && pageIndex === 1) {
      return [...Array(3)].map((_, i) => (
        <Skeleton
          key={i}
          variant="rectangular"
          height={150}
          sx={{ mb: 2, borderRadius: 2 }}
        />
      ));
    }

    if (allTickets?.length > 0) {
      return (
        <>
          {allTickets.map((ticket, index) => (
            <TicketCard key={index} ticket={ticket} />
          ))}

          {/* Load more skeletons */}
          {isFetching &&
            pageIndex > 1 &&
            [...Array(2)].map((_, i) => (
              <Skeleton
                key={i}
                variant="rectangular"
                height={150}
                sx={{ mb: 2, borderRadius: 2 }}
              />
            ))}

          {/* Load More Button */}
          {!isFetching && hasMore && (
            <Box textAlign="center" mt={2}>
              <Button
                variant="contained"
                onClick={() => setPageIndex((prev) => prev + 1)}
                disabled={isFetching}
              >
                {isFetching ? "Loading..." : "Load More"}
              </Button>
            </Box>
          )}
        </>
      );
    }
    return (
      <Box
        sx={{
          mt: 4,
          pb: 2,
          textAlign: "center",
          color: "text.secondary",
        }}
      >
        <HistoryIcon sx={{ fontSize: 48, mb: 1 }} />
        <Typography variant="h6">
          {tabValue === 0 ? "No Upcoming Orders" : "No Past Orders"}
        </Typography>
      </Box>
    );
  };

  return (
    <Container-fluid>
      <Box
        sx={{ backgroundColor: "rgb(245, 245, 245)", borderRadius: 2 }}
        pb={2}
      >
        <Box sx={{ backgroundColor: "#f3d5d9" }}>
          <Container>
            <Tabs
              value={tabValue}
              onChange={handleChange}
              indicatorColor="error"
              textColor="primary"
              aria-label="Order Tabs"
              sx={{ backgroundColor: "#f3d5d9" }}
            >
              <Tab label="Upcoming" />
              <Tab label="History" />
            </Tabs>
          </Container>
        </Box>

        <Container sx={{ mt: 2 }}>{renderTickets()}</Container>
      </Box>
    </Container-fluid>
  );
}
