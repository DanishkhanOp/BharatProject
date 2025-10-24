import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import DistrictDashboard from "./pages/DistrictDashboard.jsx";
import { Container, AppBar, Toolbar, Typography } from "@mui/material";

export default function App() {
  return (
    <Router>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🌾 Our Voice, Our Rights
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/district/:districtName" element={<DistrictDashboard />} />
        </Routes>
      </Container>
    </Router>
  );
}
