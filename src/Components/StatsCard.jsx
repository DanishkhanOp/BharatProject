import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

export default function StatsCard({ title, value, color }) {
  return (
    <Card sx={{ borderLeft: `6px solid ${color}`, m: 1 }} role="region" aria-label={title}>
      <CardContent>
        <Typography variant="subtitle1">{title}</Typography>
        <Typography variant="h5" fontWeight="bold">
          {Number(value).toLocaleString("en-IN")}
        </Typography>
      </CardContent>
    </Card>
  );
}
  