import { useState } from "react";
import { Box, Toolbar, useMediaQuery, useTheme } from "@mui/material";
import Sidebar from "./Sidebar";
import AppBar from "./AppBar";

const drawerWidth = 280;

function MainLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {isMobile && <AppBar onMenuClick={handleDrawerToggle} />}
      <Sidebar mobileOpen={mobileOpen} onMobileClose={handleDrawerToggle} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 1, sm: 2, md: 3 },
          width: {
            xs: "100%",
            md: `calc(100% - ${drawerWidth}px)`,
          },
          minHeight: "100vh",
          backgroundColor: (theme) => theme.palette.grey[50],
          transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          ...(isMobile && {
            mt: "64px", // AppBar height
          }),
        }}
      >
        {!isMobile && <Toolbar />}
        {children}
      </Box>
    </Box>
  );
}

export default MainLayout;
