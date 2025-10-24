import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Grid, CircularProgress } from "@mui/material";
import { getDistrictPerformance } from "../services/api.js";
import StatsCard from "../Components/StatsCard.jsx";
import ChartCard from "../Components/ChartCard.jsx";

export default function DistrictDashboard() {
  const { districtName } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getDistrictPerformance(districtName);
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [districtName]);

  if (loading) return <Box textAlign="center" mt={4}><CircularProgress /> Loading...</Box>;
  if (!data.length) return <Typography textAlign="center" mt={4}>No data available for {districtName}</Typography>;

  const latest = data[data.length - 1];

  const chartDataExp = data.map(d => ({ month: d.month, value: d.totalExp }));
  const chartDataHH = data.map(d => ({ month: d.month, value: d.totalHouseholdsWorked }));
  const chartDataWomen = data.map(d => ({ month: d.month, value: d.womenPersondays }));

  return (
    <Box>
      <Typography variant="h5" gutterBottom textAlign="center" color="primary">
        {districtName} — MGNREGA Dashboard
      </Typography>

      <Grid container spacing={2} justifyContent="center" sx={{ mb: 3 }}>
        <StatsCard title="💰 Total Expenditure" value={latest.totalExp} color="#4caf50" />
        <StatsCard title="🏠 Households Worked" value={latest.totalHouseholdsWorked} color="#ff9800" />
        <StatsCard title="👩‍🌾 Women Persondays (%)" value={latest.womenPersondays} color="#2196f3" />
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}><ChartCard title="Monthly Expenditure" data={chartDataExp} label="₹" /></Grid>
        <Grid item xs={12} md={4}><ChartCard title="Households Worked" data={chartDataHH} label="HH" /></Grid>
        <Grid item xs={12} md={4}><ChartCard title="Women Persondays" data={chartDataWomen} label="%" /></Grid>
      </Grid>

      <Box mt={3} p={2} bgcolor="#fff8e1" borderRadius={2}>
        <Typography variant="h6" gutterBottom>Quick Insights</Typography>
        <Typography variant="body1">👷 {latest.averageDaysEmployment || "N/A"} days of work provided per household.</Typography>
        <Typography variant="body1">👩‍🌾 Women contributed <strong>{latest.womenPersondays || "N/A"}%</strong> of persondays.</Typography>
        <Typography variant="body1">💰 Payments generated within 15 days: <strong>{latest.percentPayments15Days || "N/A"}%</strong>.</Typography>
        <Typography variant="body1">🧱 Total Works Completed: <strong>{latest.completedWorks?.toLocaleString() || "N/A"}</strong></Typography>
      </Box>
    </Box>
  );
}
