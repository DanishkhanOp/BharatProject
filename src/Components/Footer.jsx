import React from "react";
import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box textAlign="center" py={2} mt={4} bgcolor="#f1f1f1">
      <Typography variant="body2">
        Data Source: <a href="https://data.gov.in">data.gov.in</a> | © 2025
      </Typography>
    </Box>
  );
}
