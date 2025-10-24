import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';

export default function Loader() {
  return (
    <Box textAlign="center" sx={{ mt: 6 }}>
      <CircularProgress color="primary" />
      <Typography sx={{ mt: 2 }}>Loading data...</Typography>
    </Box>
  );
}
