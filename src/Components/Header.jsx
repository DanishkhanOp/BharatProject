import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  return (
    <AppBar position="sticky" color="success">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold">
          हमारी आवाज़, हमारे अधिकार
        </Typography>
        <LanguageSwitcher />
      </Toolbar>
    </AppBar>
  );
}
  