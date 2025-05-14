import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Stack,
  Divider,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  Container
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LanguageIcon from '@mui/icons-material/Language';
import PhoneIcon from '@mui/icons-material/Phone';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

export default function InquiryForm() {
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box>
        {/* Heading */}
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Inquiry Form
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: 'gray' }}>
          Write to us by filling in the form below
        </Typography>

        {/* Grid Layout */}
        <Grid container spacing={4}>
          {/* Form Section */}
          <Grid item xs={12} md={7} lg={7}>
            <TextField
              fullWidth
              label="Name"
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Mobile Number"
              variant="outlined"
              margin="normal"
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  variant="outlined"
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <FormControl fullWidth variant="outlined" margin="normal">
                  <InputLabel>Password</InputLabel>
                  <OutlinedInput
                    type={showPassword ? 'text' : 'password'}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          onClick={togglePasswordVisibility}
                          edge="end"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                    label="Password"
                  />
                </FormControl>
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Message"
              variant="outlined"
              margin="normal"
              multiline
              rows={4}
            />
          </Grid>

          {/* Contact Info Section */}
          <Grid item xs={12} md={5} lg={5}>
            <Paper elevation={1} sx={{ p: 3, borderRadius: 2, backgroundColor: '#f5f5f5' }}>
              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
                Contact Us
              </Typography>

              <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
                <LocationOnIcon color="action" />
                <Typography variant="body2">
                  Big Tree Entertainment Private Limited<br />
                  Ground Floor, Wajeda House, Gulmohar Cross Road No. 7,<br />
                  Juhu Scheme, Mumbai, Maharashtra - 400049
                </Typography>
              </Stack>

              <Divider />

              <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2, mb: 2 }}>
                <LanguageIcon color="action" />
                <Typography variant="body2">http://www.actopass</Typography>
              </Stack>

              <Divider />

              <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
                <PhoneIcon color="action" />
                <Typography variant="body2">0123456789</Typography>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Submit Button */}
        <Box textAlign="center" mt={4}>
          <Button
            variant="contained"
            sx={{ backgroundColor: '#c95df7', color: '#fff', px: 4 }}
          >
            Chat with Us
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
