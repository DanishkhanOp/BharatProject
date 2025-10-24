import React, { useState, useEffect } from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";
import axios from "axios";

export default function DistrictSelector({ onSelect }) {
  const [district, setDistrict] = useState("");
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDistricts() {
      try {
        const res = await axios.get("http://localhost:5000/api/districts");

        setDistricts(res.data);
      } catch {
        setError("Unable to load districts.");
      } finally {
        setLoading(false);
      }
    }
    fetchDistricts();
  }, []);

  if (loading) return <Typography><CircularProgress /> Loading...</Typography>;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <FormControl fullWidth sx={{ mt: 2 }}>
      <InputLabel>Select District</InputLabel>
      <Select
        value={district}
        label="Select District"
        onChange={(e) => setDistrict(e.target.value)}
      >
        {districts.map((d) => (
          <MenuItem key={d} value={d}>{d}</MenuItem>
        ))}
      </Select>
      <Button
        sx={{ mt: 2 }}
        variant="contained"
        color="primary"
        disabled={!district}
        onClick={() => onSelect(district)}
      >
        View Dashboard
      </Button>
    </FormControl>
  );
}
