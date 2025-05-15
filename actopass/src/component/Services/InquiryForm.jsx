// import React from 'react';
// import {
//   Box,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   Paper,
//   Stack,
//   Divider,
//   FormControl,
//   InputLabel,
//   OutlinedInput,
//   InputAdornment,
//   IconButton,
//   Container
// } from '@mui/material';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import LanguageIcon from '@mui/icons-material/Language';
// import PhoneIcon from '@mui/icons-material/Phone';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';

// export default function InquiryForm() {
//   const [showPassword, setShowPassword] = React.useState(false);

//   const togglePasswordVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 5 }}>
//       <Box>
//         {/* Heading */}
//         <Typography variant="h5" fontWeight="bold" gutterBottom>
//           Inquiry Form
//         </Typography>
//         <Typography variant="body1" sx={{ mb: 4, color: 'gray' }}>
//           Write to us by filling in the form below
//         </Typography>

//         {/* Grid Layout */}
//         <Grid container spacing={4}>
//           {/* Form Section */}
//           <Grid item xs={12} md={7} lg={7}>
//             <TextField
//               fullWidth
//               label="Name"
//               variant="outlined"
//               margin="normal"
//             />
//             <TextField
//               fullWidth
//               label="Mobile Number"
//               variant="outlined"
//               margin="normal"
//             />

//             <Grid container spacing={2}>
//               <Grid item xs={12} sm={6} md={6}>
//                 <TextField
//                   fullWidth
//                   label="Email"
//                   variant="outlined"
//                   margin="normal"
//                 />
//               </Grid>
//               <Grid item xs={12} sm={6} md={6}>
//                 <FormControl fullWidth variant="outlined" margin="normal">
//                   <InputLabel>Password</InputLabel>
//                   <OutlinedInput
//                     type={showPassword ? 'text' : 'password'}
//                     endAdornment={
//                       <InputAdornment position="end">
//                         <IconButton
//                           onClick={togglePasswordVisibility}
//                           edge="end"
//                           aria-label={showPassword ? 'Hide password' : 'Show password'}
//                         >
//                           {showPassword ? <VisibilityOff /> : <Visibility />}
//                         </IconButton>
//                       </InputAdornment>
//                     }
//                     label="Password"
//                   />
//                 </FormControl>
//               </Grid>
//             </Grid>

//             <TextField
//               fullWidth
//               label="Message"
//               variant="outlined"
//               margin="normal"
//               multiline
//               rows={4}
//             />
//           </Grid>

//           {/* Contact Info Section */}
//           <Grid item xs={12} md={5} lg={5}>
//             <Paper elevation={1} sx={{ p: 3, borderRadius: 2, backgroundColor: '#f5f5f5' }}>
//               <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
//                 Contact Us
//               </Typography>

//               <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
//                 <LocationOnIcon color="action" />
//                 <Typography variant="body2">
//                   Big Tree Entertainment Private Limited<br />
//                   Ground Floor, Wajeda House, Gulmohar Cross Road No. 7,<br />
//                   Juhu Scheme, Mumbai, Maharashtra - 400049
//                 </Typography>
//               </Stack>

//               <Divider />

//               <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2, mb: 2 }}>
//                 <LanguageIcon color="action" />
//                 <Typography variant="body2">http://www.actopass</Typography>
//               </Stack>

//               <Divider />

//               <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
//                 <PhoneIcon color="action" />
//                 <Typography variant="body2">0123456789</Typography>
//               </Stack>
//             </Paper>
//           </Grid>
//         </Grid>

//         {/* Submit Button */}
//         <Box textAlign="center" mt={4}>
//           <Button
//             variant="contained"
//             sx={{ backgroundColor: '#c95df7', color: '#fff', px: 4 }}
//           >
//             Chat with Us
//           </Button>
//         </Box>
//       </Box>
//     </Container>
//   );
// }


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
  Container,
  useMediaQuery, useTheme
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LanguageIcon from '@mui/icons-material/Language';
import PhoneIcon from '@mui/icons-material/Phone';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

export default function InquiryForm() {

  const theme = useTheme();
  const isMobileOrTablet = useMediaQuery(theme.breakpoints.down('md'));


  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 5 } }}>
      <Box>
        {/* Heading */}
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Inquiry Form
        </Typography>
        <Typography variant="body1" sx={{ mb: 5, color: 'gray' }}>
          Write to us by filling in the form below
        </Typography>

        {/* Grid Layout */}
        <Grid container spacing={4} sx={{ width: '100%' }}>
          {/* Left Side Form */}
          <Grid item xs={12} md={6}  sx={{ width: { xs: '100%', md: '48%' } }}>
            <Stack spacing={2}>
              <TextField label="Name" fullWidth variant="outlined" />
              <TextField label="Mobile Number" fullWidth variant="outlined" />
              <Grid container spacing={2} sx={{ width: '100%', justifyContent: 'space-between' }}>
                <Grid item xs={12} sm={6} sx={{ width: { xs: '100%', md: '48%' } }}>
                  <TextField label="Email" fullWidth variant="outlined" />
                </Grid>
                <Grid item xs={12} sm={6} sx={{ width: { xs: '100%', md: '48%' } }}>
                  <FormControl fullWidth variant="outlined">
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
                label="Message"
                fullWidth
                multiline
                rows={4}
                variant="outlined"
              />
            </Stack>
          </Grid>

          {/* Right Side Contact Info */}
          <Grid item xs={12} md={6} sx={{ width: { xs: '100%', md: '48%' } }}>
            <Paper elevation={3} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2, backgroundColor: '#f9f9f9' }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Contact Us
              </Typography>

              <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
                <LocationOnIcon color="action" />
                <Typography variant="body2">
                  Big Tree Entertainment Private Limited<br />
                  Ground Floor, Wajeda House,<br />
                  Gulmohar Cross Road No. 7, Juhu Scheme,<br />
                  Mumbai, Maharashtra - 400049
                </Typography>
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <LanguageIcon color="action" />
                <Typography variant="body2">http://www.actopass</Typography>
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" spacing={2} alignItems="center">
                <PhoneIcon color="action" />
                <Typography variant="body2">0123456789</Typography>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Submit Button */}
        <Box textAlign="center" mt={5}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#8466f1',
              color: '#fff',
              px: 2,
              py: 0.5,
              // fontWeight: 600,
              fontSize: '1rem'
            }}
          >
            Chat with Us
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

