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

  const handleCodeApply = () => {
    if (codeInput.trim()) {
      onApplyCouponCode(codeInput.trim());
      setCodeInput("");
    }
  };

  const handleToggle = (id) => {
    setExpandedCoupons((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 420, p: 3, bgcolor: "#f9f9fb", minHeight: "100vh" }}>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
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

        {/* Code Input */}
        <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Enter coupon code"
            size="small"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            sx={{
              backgroundColor: "#fff",
              borderRadius: 1,
            }}
          />
          <Button
            variant="contained"
            color="primary"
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

        {/* Coupon List */}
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
                  backgroundColor: "#fff",
                  borderRadius: 2,
                  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                }}
              >
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <DiscountIcon fontSize="small" color="primary" />
                    <Typography
                      variant="body2"
                      sx={{
                        backgroundColor: theme.palette.primary.light,
                        color: theme.palette.primary.dark,
                        px: 1.2,
                        py: 0.3,
                        borderRadius: 1,
                        fontWeight: 600,
                        fontSize: 13,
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
                    color="text.secondary"
                    component="div"
                    dangerouslySetInnerHTML={{ __html: renderHTML }}
                    sx={{ mb: 1 }}
                  />

                  {showToggle && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: "inline-block",
                        color: theme.palette.primary.main,
                        cursor: "pointer",
                        fontWeight: 500,
                        "&:hover": { textDecoration: "underline" },
                      }}
                      onClick={() => handleToggle(coupon.DiscountMasterid)}
                    >
                      {isExpanded ? "− Less" : "+ More"}
                    </Typography>
                  )}

                  <Divider sx={{ my: 2 }} />

                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    size="small"
                    sx={{
                      fontWeight: 600,
                      borderRadius: 1.5,
                      textTransform: "none",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: theme.palette.primary.light,
                      },
                    }}
                    onClick={() => onSelectCoupon(coupon)}
                  >
                    Apply Coupon
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Drawer>
  );
}
