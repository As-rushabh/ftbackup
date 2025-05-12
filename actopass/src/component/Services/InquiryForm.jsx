import { Box, Container, FormLabel, Icon, TextField } from '@mui/material'
import React from 'react'
import LocationPinIcon from '@mui/icons-material/LocationPin';
import LinkIcon from '@mui/icons-material/Link';

export default function InquiryForm() {
  return (
    <div>
        <Container>
            <Box sx={{ width: '100%', maxWidth: '100%', display:'flex', justifyContent: 'space-between', gap: '30px', padding: '20px 0px', borderRadius: '20px' }}>
                <Box sx={{ width: '50%', maxWidth: '100%' }}>
                    <Box sx={{ py: 2 }}>
                        <FormLabel>Hello</FormLabel>
                        <TextField id="outlined-basic" variant="outlined" fullWidth  />
                    </Box>
                    <Box sx={{ py: 2 }}>
                        <FormLabel>Mobile Number</FormLabel>
                        <TextField id="outlined-number"  type="number"
                            slotProps={{
                                inputLabel: {
                                shrink: true,
                                },
                            }}
                            fullWidth
                        />
                    </Box>
                    
                    <Box >
                        <FormLabel>Email</FormLabel>
                        <TextField fullWidth id="outlined-basic"  variant="outlined" type="email"   />
                    </Box>
                    <Box>
                        <FormLabel>Password</FormLabel>
                        <TextField fullWidth id="outlined-password-input"  type="password" autoComplete="current-password"  />
                    </Box>
                    <Box sx={{ py: 2 }}>
                        <TextField id="outlined-basic" label="Outlined" variant="outlined" type='textarea' fullWidth  />
                    </Box>
                </Box>

                <Box sx={{ width: '50%', maxWidth: '100%' }}>
                    <Box sx={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius:'20px' }}>
                        <h3>Contact Us</h3>
                        <Box sx={{ width: '100%', display:'flex', justifyContent: 'flex-start', gap: '10px', borderBottom: '1px solid', padding: '20px' }}>
                            <p><LocationPinIcon/></p>
                            <p>Big Tree Entertainment Private Limited Ground Floor, Wajeda House, Gulmohar Cross Road No. 7, Juhu Scheme, Mumbai, Maharashtra - 400049</p>
                        </Box>
                        <Box sx={{ width: '100%', display:'flex', justifyContent: 'flex-start', gap: '10px', borderBottom: '1px solid', padding: '20px' }}>
                            <p><LinkIcon/></p>
                            <p>Big Tree Entertainment Private Limited Ground Floor, Wajeda House, Gulmohar Cross Road No. 7, Juhu Scheme, Mumbai, Maharashtra - 400049</p>
                        </Box>
                        <Box sx={{ width: '100%', display:'flex', justifyContent: 'flex-start', gap: '10px', padding: '20px' }}>
                            <p><LinkIcon /></p>
                            <p>+91 9016342533</p>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Container>
    </div>
  )
}

