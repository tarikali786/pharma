import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  Avatar,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import TableChartIcon from "@mui/icons-material/TableChart";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import SettingsIcon from "@mui/icons-material/Settings";
import MedicationIcon from "@mui/icons-material/Medication";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 280;

const menuItems = [
  {
    text: "Dashboard",
    subtitle: "Overview & Analytics",
    icon: <DashboardIcon />,
    path: "/",
  },
  {
    text: "Products Table",
    subtitle: "View All Products",
    icon: <TableChartIcon />,
    path: "/products",
  },
  {
    text: "Analytics",
    subtitle: "Reports & Insights",
    icon: <AnalyticsIcon />,
    path: "/analytics",
  },
];

function Sidebar({ mobileOpen, onMobileClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    if (mobileOpen) {
      onMobileClose();
    }
  };

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: (theme) => theme.palette.primary.dark,
        color: "white",
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          px: 3,
          py: 3,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <MedicationIcon sx={{ fontSize: 32, color: "warning.main" }} />
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
              lineHeight: 1.2,
            }}
          >
            Pharma Dashboard
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "0.75rem",
            }}
          >
            Admin Panel
          </Typography>
        </Box>
      </Box>

      {/* Welcome Section */}
      <Box sx={{ px: 3, pb: 2 }}>
        <Typography
          variant="body2"
          sx={{
            color: "rgba(255, 255, 255, 0.9)",
            fontSize: "0.875rem",
          }}
        >
          Welcome back, Admin
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />

      {/* Navigation Menu */}
      <List
        sx={{ px: 1.5, py: 2, flexGrow: 1 }}
        role="menu"
        aria-label="Main navigation"
      >
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleNavigation(item.path);
                  }
                }}
                aria-current={isActive ? "page" : undefined}
                role="menuitem"
                tabIndex={0}
                sx={{
                  borderRadius: 2,
                  backgroundColor: isActive
                    ? "rgba(255, 255, 255, 0.15)"
                    : "transparent",
                  color: "white",
                  py: 1.5,
                  transition: "background-color 0.2s ease-in-out",
                  "&:hover": {
                    backgroundColor: isActive
                      ? "rgba(255, 255, 255, 0.2)"
                      : "rgba(255, 255, 255, 0.08)",
                  },
                  "&:focus-visible": {
                    outline: "2px solid rgba(255, 255, 255, 0.5)",
                    outlineOffset: 2,
                  },
                  "& .MuiListItemIcon-root": {
                    color: isActive ? "white" : "rgba(255, 255, 255, 0.7)",
                    minWidth: 40,
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText
                  primary={item.text}
                  secondary={item.subtitle}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "0.9375rem",
                  }}
                  secondaryTypographyProps={{
                    fontSize: "0.75rem",
                    color: "rgba(255, 255, 255, 0.6)",
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />

      {/* Bottom Actions */}
      <Box sx={{ p: 1.5 }}>
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            sx={{
              borderRadius: 2,
              color: "rgba(255, 255, 255, 0.9)",
              py: 1.5,
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.08)",
              },
              "& .MuiListItemIcon-root": {
                color: "rgba(255, 255, 255, 0.7)",
                minWidth: 40,
              },
            }}
          >
            <ListItemIcon>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText
              primary="Settings"
              primaryTypographyProps={{
                fontWeight: 500,
                fontSize: "0.9375rem",
              }}
            />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
            sx={{
              borderRadius: 2,
              color: "rgba(255, 255, 255, 0.9)",
              py: 1.5,
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.08)",
              },
              "& .MuiListItemIcon-root": {
                color: "rgba(255, 255, 255, 0.7)",
                minWidth: 40,
              },
            }}
          >
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText
              primary="Sign Out"
              primaryTypographyProps={{
                fontWeight: 500,
                fontSize: "0.9375rem",
              }}
            />
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "none",
            backgroundColor: (theme) => theme.palette.primary.dark,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Sidebar */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            backgroundColor: (theme) => theme.palette.primary.dark,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}

export default Sidebar;
