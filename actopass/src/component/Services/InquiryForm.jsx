import { Box, Container, FormLabel, Icon, TextField } from '@mui/material'
import React from 'react'
import LocationPinIcon from '@mui/icons-material/LocationPin';

export default function InquiryForm() {
  return (
    <div>
        <Container>
            <Box sx={{ width: '100%', maxWidth: '100%' }}>
                <Box sx={{ width: '50%', maxWidth: '100%' }}>
                    <Box sx={{ py: 2 }}>
                        <FormLabel>Hello</FormLabel>
                        <TextField id="outlined-basic" variant="outlined" fullWidth  />
                    </Box>
                    <Box sx={{ py: 2 }}>
                        <TextField id="outlined-number" label="Number" type="number"
                            slotProps={{
                                inputLabel: {
                                shrink: true,
                                },
                            }}
                            fullWidth
                        />
                    </Box>
                    <Box sx={{ width: '100%;', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', py: 2 }}>
                        <TextField id="outlined-basic" label="Outlined" variant="outlined" type="email"  sx={{ width: '49%',  }} />
                        <TextField id="outlined-password-input" label="Password" type="password" autoComplete="current-password"  sx={{ width: '49%' }} />
                    </Box>
                    <Box sx={{ py: 2 }}>
                        <TextField id="outlined-basic" label="Outlined" variant="outlined" type='textarea' fullWidth  />
                    </Box>
                </Box>

                <Box sx={{ width: '50%', maxWidth: '100%' }}>
                    <h3>Contact Us</h3>
                    <Box sx={{ width: '100%', display:'flex', justifyContent: 'space-between' }}>
                        <p><LocationPinIcon/></p>
                        <p>Big Tree Entertainment Private Limited Ground Floor, Wajeda House, Gulmohar Cross Road No. 7, Juhu Scheme, Mumbai, Maharashtra - 400049</p>
                    </Box>
                    <Box sx={{ width: '100%', display:'flex', justifyContent: 'space-between' }}>
                        <p><LocationPinIcon/></p>
                        <p>Big Tree Entertainment Private Limited Ground Floor, Wajeda House, Gulmohar Cross Road No. 7, Juhu Scheme, Mumbai, Maharashtra - 400049</p>
                    </Box>
                    <Box sx={{ width: '100%', display:'flex', justifyContent: 'space-between' }}>
                        <p><LocationPinIcon/></p>
                        <p>Big Tree Entertainment Private Limited Ground Floor, Wajeda House, Gulmohar Cross Road No. 7, Juhu Scheme, Mumbai, Maharashtra - 400049</p>
                    </Box>
                </Box>
            </Box>
        </Container>
    </div>
  )
}

