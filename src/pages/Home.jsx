import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import DistrictSelector from "../Components/DistrictSelector.jsx";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const handleSelect = (district) => {
    if (district) navigate(`/district/${district}`);
  };

  return (
    <Box textAlign="center">
      <Paper elevation={3} sx={{ p: 4, backgroundColor: "#fffde7" }}>
        <Typography variant="h5" gutterBottom color="primary">
          Select Your District
        </Typography>
        <Typography variant="body1" gutterBottom>
          View MGNREGA performance of your district with simple charts and insights.
        </Typography>
        <DistrictSelector onSelect={handleSelect} />
      </Paper>
    </Box>
  );
}
