import React from "react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Tabs, Tab, Typography, Container } from "@mui/material";
import TicketCard from "../Tickit/TickitCards";
import HistoryIcon from "@mui/icons-material/History";
import { useGetUserTicketsQuery } from "../../Redux/Apislice/TickitSlice";
import { setUser } from "../../Redux/Slice/Authslice";
import { Skeleton } from "@mui/material";
import { Outlet } from "react-router-dom";
export default function YourOrders() {
  const [tabValue, setTabValue] = useState(0);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.MobileNo) {
      setMobile(storedUser.MobileNo);
      dispatch(setUser(storedUser));
    }
  }, [dispatch]);

  const handleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const {
    data: tickets,
    isLoading,
    error,
  } = useGetUserTicketsQuery(
    {
      mobile,
      type: tabValue === 0 ? "Upcoming" : "History",
      pageIndex: 1,
      pageCount: 10,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  return (
    <Container-fluid>
      <Box sx={{ backgroundColor: "rgb(245, 245, 245)", borderRadius: 2 }}>
        {/* Tabs */}
        <Box sx={{ backgroundColor: "#f3d5d9", overflow: "hidden" }}>
          <Container>
            <Tabs
              value={tabValue}
              onChange={handleChange}
              indicatorColor="error"
              textColor="primary"
              variant=""
              scrollButtons="auto"
              aria-label="Order Tabs"
              sx={{ backgroundColor: "#f3d5d9" }}
            >
              <Tab
                label="Upcoming"
                id="order-tab-0"
                aria-controls="order-tabpanel-0"
              />
              <Tab
                label="History"
                id="order-tab-1"
                aria-controls="order-tabpanel-1"
              />
            </Tabs>
          </Container>
        </Box>

        {/* Upcoming Tab */}
        {tabValue === 0 && (
          <Container>
            <Box sx={{ mt: 2, py: 0 }}>
              {isLoading ? (
                <Box>
                  {[...Array(3)].map((_, i) => (
                    <Skeleton
                      key={i}
                      variant="rectangular"
                      height={150}
                      sx={{ mb: 2, borderRadius: 2 }}
                    />
                  ))}
                </Box>
              ) : tickets?.length > 0 ? (
                tickets.map((ticket, index) => (
                  <TicketCard key={index} ticket={ticket} />
                ))
              ) : (
                <Box
                  sx={{
                    mt: 4,
                    pb: 2,
                    textAlign: "center",
                    color: "text.secondary",
                  }}
                >
                  <HistoryIcon sx={{ fontSize: 48, mb: 1 }} />
                  <Typography variant="h6">No Upcoming Orders</Typography>
                </Box>
              )}
            </Box>
          </Container>
        )}

        {/* History Tab */}
        {tabValue === 1 && (
          <Container>
            <Box sx={{ mt: 2 }}>
              {isLoading ? (
                <Box>
                  {[...Array(3)].map((_, i) => (
                    <Skeleton
                      key={i}
                      variant="rectangular"
                      height={150}
                      sx={{ mb: 2, borderRadius: 2 }}
                    />
                  ))}
                </Box>
              ) : tickets?.length > 0 ? (
                tickets.map((ticket, index) => (
                  <TicketCard key={index} ticket={ticket} />
                ))
              ) : (
                <Box
                  sx={{
                    mt: 4,
                    pb: 2,
                    textAlign: "center",
                    color: "text.secondary",
                  }}
                >
                  <HistoryIcon sx={{ fontSize: 48, mb: 1 }} />
                  <Typography variant="h6">No Past Orders</Typography>
                </Box>
              )}
            </Box>
          </Container>
        )}
      </Box>
    </Container-fluid>
  );
}
