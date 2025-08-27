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
  useMediaQuery,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DiscountIcon from "@mui/icons-material/Discount";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import {
  useGetSingleDiscountQuery,
  useLazyGetSingleDiscountQuery,
} from "../../Redux/Apislice/Discount";

export default function CouponDrawer({
  open,
  onClose,
  coupons = [],
  onApplyCouponCode,
  onSelectCoupon,
  mobileNo,
  eventMasterId,
  totalPrice,
  TotalTicketQty,
  enqueueSnackbar,
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [codeInput, setCodeInput] = useState("");
  const [expandedCoupons, setExpandedCoupons] = useState({});
  const [triggerSingleDiscount] = useLazyGetSingleDiscountQuery();

  // const handleCodeApply = () => {
  //   const trimmedCode = codeInput.trim();
  //   if (!trimmedCode) return;
  //   onApplyCouponCode(trimmedCode);
  //   setCodeInput("");
  // };
  // Manual input apply
  const handleCodeApply = async () => {
    const trimmedCode = codeInput.trim();
    if (!trimmedCode) return;

    const matchedCoupon = coupons.find(
      (c) => c.DisCountCode?.toLowerCase() === trimmedCode.toLowerCase()
    );

    if (matchedCoupon) {
      // Local coupon
      onSelectCoupon(matchedCoupon);
      setAppliedCoupon(matchedCoupon);
      enqueueSnackbar("Coupon applied successfully", { variant: "success" });
      onClose();
    } else {
      // Hidden / backend coupon
      try {
        const result = await triggerSingleDiscount({
          eventMasterId,
          promoCode: trimmedCode,
          totalPrice,
          TotalTicketQty,
          mobileNo,
        }).unwrap();

        if (result?.Success === true || result?.Applicable === "Yes") {
          onSelectCoupon(result);
          setAppliedCoupon(result);
          enqueueSnackbar("Coupon applied successfully", {
            variant: "success",
          });
          onClose();
        } else {
          enqueueSnackbar(result?.Message || "Invalid coupon code.", {
            variant: "error",
          });
        }
      } catch (err) {
        console.error("Error applying coupon", err);
        enqueueSnackbar("Something went wrong. Please try again.", {
          variant: "error",
        });
      }
    }

    setCodeInput("");
  };

  // Select from list (no API call)
  const handleCouponSelect = (coupon) => {
    if (coupon.Applicable === "Yes") {
      onSelectCoupon(coupon);
      setAppliedCoupon(coupon);
      onClose();
    }
  };
  const handleToggle = (id) => {
    setExpandedCoupons((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: isMobile ? "100%" : isTablet ? "80%" : 420,
          maxWidth: "100%",
        },
      }}
    >
      <Box
        sx={{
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
            px: { xs: 2, sm: 3 },
            py: 2,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocalOfferIcon color="primary" />
              <Typography
                variant="h6"
                fontWeight="bold"
                color="primary.dark"
                sx={{ fontSize: { xs: "1rem", sm: "1.1rem" } }}
              >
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
                px: { xs: 2, sm: 3 },
                borderRadius: 1,
              }}
              onClick={handleCodeApply}
            >
              Apply
            </Button>
          </Stack>
        </Box>

        {/* Scrollable Coupon Content */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            px: { xs: 2, sm: 3 },
            py: 2,
          }}
        >
          <Typography
            variant="subtitle2"
            fontWeight={700}
            gutterBottom
            color="text.secondary"
          >
            Available Coupons
          </Typography>

          {coupons.length === 0 ? (
            <Typography
              variant="body2"
              color="text.disabled"
              sx={{ textAlign: "center", mt: 4 }}
            >
              No coupons available
            </Typography>
          ) : (
            <Stack spacing={2}>
              {coupons.map((coupon) => {
                const fullHTML = coupon.TermsConditions || "";
                const isExpanded = expandedCoupons[coupon.DiscountMasterid];
                const maxChars = 20;

                const tempDiv = document.createElement("div");
                tempDiv.innerHTML = fullHTML;
                const plainText =
                  tempDiv.textContent || tempDiv.innerText || "";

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
                      pointerEvents:
                        coupon.Applicable === "No" ? "none" : "auto",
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

                      <Typography
                        fontWeight={600}
                        sx={{ mb: 0.5, fontSize: { xs: "0.9rem", sm: "1rem" } }}
                      >
                        {coupon.Description}
                      </Typography>

                      <Typography
                        variant="body2"
                        component="div"
                        color="text.secondary"
                        dangerouslySetInnerHTML={{ __html: renderHTML }}
                        sx={{
                          mb: 1,
                          fontSize: "0.875rem",
                          lineHeight: 1.4,
                        }}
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
                        // onClick={() => {
                        //   if (coupon.Applicable === "Yes")
                        //     onSelectCoupon(coupon);
                        // }}
                        onClick={() => handleCouponSelect(coupon)}
                      >
                        {appliedCoupon?.DisCountCode === coupon.DisCountCode
                          ? "Applied"
                          : coupon.Applicable === "No"
                          ? "Not Applicable"
                          : "Apply Coupon"}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}
