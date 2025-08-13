import React, { useState } from "react";
import {
  Box,
  Drawer,
  Typography,
  TextField,
  IconButton,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DiscountIcon from "@mui/icons-material/Discount";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

export default function CouponDrawer({
  open,
  onClose,
  coupons = [],
  onApplyCouponCode,
  onSelectCoupon,
}) {
  const theme = useTheme();
  const [codeInput, setCodeInput] = useState("");
  const [expandedCoupons, setExpandedCoupons] = useState({});

  // const handleCodeApply = () => {
  //   if (codeInput.trim()) {
  //     onApplyCouponCode(codeInput.trim());
  //     setCodeInput("");
  //   }
  // };
  const handleCodeApply = () => {
    const trimmedCode = codeInput.trim();

    if (!trimmedCode) {
      enqueueSnackbar("Please enter a coupon code.", { variant: "warning" });
      return;
    }

    const matchedCoupon = coupons.find(
      (c) =>
        (c?.CouponCode || c?.DisCountCode || "").toLowerCase() ===
        trimmedCode.toLowerCase()
    );

    if (!matchedCoupon) {
      enqueueSnackbar("Invalid coupon code.", { variant: "error" });
      return;
    }

    if (matchedCoupon.Applicable !== "Yes") {
      enqueueSnackbar("This coupon is not applicable.", { variant: "info" });
      return;
    }

    onApplyCouponCode(matchedCoupon);
    setCodeInput("");
  };

  const handleToggle = (id) => {
    setExpandedCoupons((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: 420,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          bgcolor: theme.palette.background.default,
        }}
      >
        {/* Sticky Header */}
        <Box
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            backgroundColor: theme.palette.background.default,
            borderBottom: `1px solid ${theme.palette.divider}`,
            px: 3,
            py: 2,
          }}
        >
          {/* Title and Close */}
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocalOfferIcon color="primary" />
              <Typography variant="h6" fontWeight="bold" color="primary.dark">
                Apply Coupon
              </Typography>
            </Box>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Input */}
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              placeholder="Enter coupon code"
              size="small"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              sx={{ backgroundColor: "#fff", borderRadius: 1 }}
            />
            <Button
              variant="contained"
              color="primary"
              disabled={!codeInput.trim()}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                borderRadius: 1,
              }}
              onClick={handleCodeApply}
            >
              Apply
            </Button>
          </Stack>
        </Box>

        {/* Scrollable Coupon Content */}
        <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2 }}>
          <Typography
            variant="subtitle2"
            fontWeight={700}
            gutterBottom
            color="text.secondary"
          >
            Available Coupons
          </Typography>

          <Stack spacing={2}>
            {coupons.map((coupon) => {
              const fullHTML = coupon.TermsConditions || "";
              const isExpanded = expandedCoupons[coupon.DiscountMasterid];
              const maxChars = 20;

              const tempDiv = document.createElement("div");
              tempDiv.innerHTML = fullHTML;
              const plainText = tempDiv.textContent || tempDiv.innerText || "";

              const showToggle = plainText.length > maxChars;
              let renderHTML;
              if (isExpanded || !showToggle) {
                renderHTML = fullHTML;
              } else {
                const shortened = plainText.slice(0, maxChars).trim() + "...";
                renderHTML = `<p>${shortened}</p>`;
              }

              return (
                <Card
                  key={coupon.DiscountMasterid}
                  variant="outlined"
                  sx={{
                    backgroundColor:
                      coupon.Applicable === "No"
                        ? theme.palette.action.disabledBackground
                        : theme.palette.background.paper,
                    borderRadius: 2,
                    boxShadow: coupon.Applicable === "Yes" ? 2 : 0,
                    opacity: coupon.Applicable === "No" ? 0.6 : 1,
                    pointerEvents: coupon.Applicable === "No" ? "none" : "auto",
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      mb={1}
                    >
                      <DiscountIcon fontSize="small" color="primary" />
                      <Typography
                        variant="body2"
                        sx={{
                          backgroundColor: theme.palette.primary.main,
                          color: theme.palette.getContrastText(
                            theme.palette.primary.main
                          ),
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "4px",
                          fontWeight: 600,
                          fontSize: "0.75rem",
                        }}
                      >
                        {coupon.DisCountCode}
                      </Typography>
                    </Stack>

                    <Typography fontWeight={600} sx={{ mb: 0.5 }}>
                      {coupon.Description}
                    </Typography>

                    <Typography
                      variant="body2"
                      component="div"
                      color="text.secondary"
                      dangerouslySetInnerHTML={{ __html: renderHTML }}
                      sx={{ mb: 1, fontSize: "0.875rem", lineHeight: 1.4 }}
                    />

                    {showToggle && (
                      <Typography
                        variant="caption"
                        sx={{
                          display: "inline-block",
                          color: theme.palette.primary.main,
                          cursor: "pointer",
                          fontWeight: 500,
                          mt: -1,
                          "&:hover": {
                            textDecoration: "underline",
                          },
                        }}
                        onClick={() => handleToggle(coupon.DiscountMasterid)}
                      >
                        {isExpanded ? "− Less" : "+ More"}
                      </Typography>
                    )}

                    <Divider sx={{ my: 2 }} />

                    <Button
                      variant={
                        coupon.Applicable === "Yes" ? "contained" : "outlined"
                      }
                      fullWidth
                      disabled={coupon.Applicable === "No"}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        borderRadius: 2,
                        textTransform: "none",
                        transition: "all 0.3s ease",
                        color:
                          coupon.Applicable === "Yes"
                            ? theme.palette.getContrastText(
                                theme.palette.primary.main
                              )
                            : theme.palette.text.disabled,
                        backgroundColor:
                          coupon.Applicable === "Yes"
                            ? theme.palette.primary.main
                            : theme.palette.action.disabledBackground,
                        borderColor: theme.palette.divider,
                        "&:hover": {
                          backgroundColor:
                            coupon.Applicable === "Yes"
                              ? theme.palette.primary.dark
                              : theme.palette.action.disabledBackground,
                        },
                      }}
                      onClick={() => {
                        if (coupon.Applicable === "Yes") onSelectCoupon(coupon);
                      }}
                    >
                      {coupon.Applicable === "No"
                        ? "Not Applicable"
                        : "Apply Coupon"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>
        </Box>
      </Box>
    </Drawer>
  );
}
