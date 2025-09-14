import React, { useState } from "react";
import { styled, useTheme } from "@mui/material/styles";
import {
  Box,
  Drawer as MuiDrawer,
  CssBaseline,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useMediaQuery,
  Tooltip,
  Zoom,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import HomeIcon from "@mui/icons-material/Home";
import ArticleIcon from "@mui/icons-material/Article";
import WorkIcon from "@mui/icons-material/Work";
import PeopleIcon from "@mui/icons-material/People";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import CodeIcon from "@mui/icons-material/Code";
import PaletteIcon from "@mui/icons-material/Palette";

import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;
const closedWidth = 80;

// Glassmorphism background for the drawer
const Drawer = styled(MuiDrawer)(({ theme }) => ({
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  [theme.breakpoints.up("md")]: {
    "& .MuiDrawer-paper": {
      border: "none",
      boxShadow: "0 0 20px rgba(0, 0, 0, 0.16)",
      background: "rgba(161, 161, 161, 0.31)",
      backdropFilter: "blur(10px)",
      transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.easeInOut,
        duration: theme.transitions.duration.standard,
      }),
    },
  },
  [theme.breakpoints.down("md")]: {
    position: "fixed",
    bottom: 0,
    top: "auto",
    width: "100%",
    zIndex: 1000,
    "& .MuiDrawer-paper": {
      border: "none",
      boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.16)",
      background: "rgba(161, 161, 161, 0.31)",
      backdropFilter: "blur(10px)",
      height: "70px",
      overflow: "hidden",
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
      padding: "0 10px",
      width: "100%",
    },
  },
}));

// Styled avatar with gradient
const GradientAvatar = styled(Avatar)(({ theme }) => ({
  background:
    "linear-gradient(45deg, #75757521 0%, #00000027 50%, #0000002d 100%)",
  width: 50,
  height: 50,
  marginBottom: theme.spacing(1),
  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

// Custom icon with hover effect
const AnimatedIconButton = styled(IconButton)(({ theme }) => ({
  transition: "all 0.3s ease",
  background: "rgba(202, 202, 202, 0.05)",
  "&:hover": {
    transform: "rotate(90deg)",
    background: "rgba(194, 194, 194, 0.1)",
  },
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

// Mobile navigation button
const MobileNavButton = styled(IconButton)(({ theme, isActive }) => ({
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "25%",
  maxWidth: "80px",
  height: "70px",
  color: isActive ? "white" : "rgba(204, 204, 204, 0.8)",
  borderRadius: 0,
  padding: "8px",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  "& .MuiTypography-root": {
    fontSize: "0.7rem",
    marginTop: "4px",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

export default function PortfolioDrawer() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const allPages = [
    { text: "Home", icon: <HomeIcon />, path: "/" },
    { text: "CV", icon: <ArticleIcon />, path: "/cv" },
    { text: "Projects", icon: <CodeIcon />, path: "/projects" },
    { text: "Collaborations", icon: <PeopleIcon />, path: "/collaborate" },
    { text: "Contact", icon: <ContactMailIcon />, path: "/contact" },
  ];

  const mobilePages = [
    { text: "Home", icon: <HomeIcon />, path: "/" },
    { text: "CV", icon: <ArticleIcon />, path: "/cv" },
    { text: "Projects", icon: <CodeIcon />, path: "/projects" },
    { text: "Contact", icon: <ContactMailIcon />, path: "/contact" },
  ];

  const pages = isMobile ? mobilePages : allPages;

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          "& .MuiDrawer-paper": {
            width: isMobile ? "100%" : open ? drawerWidth : closedWidth,
            height: isMobile ? "70px" : "100vh",
            display: "flex",
            flexDirection: isMobile ? "row" : "column",
            alignItems: isMobile ? "center" : open ? "flex-start" : "center",
            padding: isMobile ? "0" : open ? "20px 15px" : "20px 0",
            overflowX: "auto",
            justifyContent: isMobile ? "space-around" : "space-between",
            // Scrollbar styling
            "&::-webkit-scrollbar": {
              width: "8px",
              height: "8px",
            },
            "&::-webkit-scrollbar-track": {
              background: "rgba(161, 161, 161, 0.2)",
              borderRadius: "4px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "rgba(204, 204, 204, 0.5)",
              borderRadius: "4px",
              "&:hover": {
                background: "rgba(204, 204, 204, 0.7)",
              },
            },
            // Firefox scrollbar styling
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(204, 204, 204, 0.5) rgba(161, 161, 161, 0.2)",
          },
        }}
      >
        {!isMobile && (
          <Box>
            {/* Header with Avatar and Toggle Button */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                mb: 3,
                transition: "all 0.3s ease",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                  justifyContent: open ? "space-between" : "center",
                }}
              >
                {open && (
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <GradientAvatar>OYS</GradientAvatar>
                    <Box sx={{ ml: 2 }}>
                      <Typography
                        variant="body1"
                        sx={{
                          color: "rgba(204, 204, 204, 0.8)",
                          fontWeight: "bold",
                        }}
                      >
                        OYS DINA
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: "rgba(204, 204, 204, 0.8)" }}
                      >
                        Multimedia Specilist
                      </Typography>
                    </Box>
                  </Box>
                )}

                <AnimatedIconButton
                  onClick={() => setOpen(!open)}
                  sx={{
                    ml: open ? 0 : "auto",
                    mr: open ? 0 : "auto",
                    color: "rgba(204, 204, 204, 0.8)",
                  }}
                >
                  {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                </AnimatedIconButton>
              </Box>
            </Box>

            <Divider sx={{ background: "rgba(0, 0, 0, 0.1)", mb: 2 }} />

            {/* Menu Items */}
            {pages.map((page, index) => {
              const isActive = location.pathname === page.path;
              const isHovered = hoveredItem === index;

              const item = (
                <ListItemButton
                  key={index}
                  onClick={() => navigate(page.path)}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? "flex-start" : "center",
                    px: 2.5,
                    borderRadius: "12px",
                    mb: 1,
                    backgroundColor: isActive
                      ? "rgba(25, 118, 210, 0.15)"
                      : isHovered
                      ? "rgba(0, 0, 0, 0.04)"
                      : "transparent",
                    transform: isHovered ? "translateX(5px)" : "translateX(0)",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.05)",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 2 : "auto",
                      justifyContent: "center",
                      color: isActive ? "white" : "rgba(204, 204, 204, 0.8)",
                      transition: "all 0.2s ease",
                      transform: isHovered ? "scale(1.2)" : "scale(1)",
                    }}
                  >
                    {page.icon}
                  </ListItemIcon>
                  {open && (
                    <ListItemText
                      primary={page.text}
                      sx={{
                        color: isActive ? "white" : "rgba(204, 204, 204, 0.8)",
                        opacity: open ? 1 : 0,
                        "& .MuiTypography-root": {
                          fontWeight: isActive ? "bold" : "normal",
                          transition: "all 0.2s ease",
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              );

              // Tooltip only when closed
              return open ? (
                item
              ) : (
                <Tooltip
                  key={index}
                  title={page.text}
                  arrow
                  placement="right"
                  TransitionComponent={Zoom}
                >
                  {item}
                </Tooltip>
              );
            })}
          </Box>
        )}

        {isMobile && (
          <>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <GradientAvatar>OYS</GradientAvatar>
              <Box sx={{ ml: 2 }}>
                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(204, 204, 204, 0.8)",
                    fontWeight: "bold",
                  }}
                >
                  OYS DINA
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(204, 204, 204, 0.8)" }}
                >
                  Multimedia Specilist
                </Typography>
              </Box>
            </Box>
            {pages.map((page, index) => {
              const isActive = location.pathname === page.path;

              return (
                <MobileNavButton
                  key={index}
                  onClick={() => navigate(page.path)}
                  isActive={isActive}
                >
                  {page.icon}
                  <Typography variant="caption">{page.text}</Typography>
                </MobileNavButton>
              );
            })}
          </>
        )}

        {/* Footer */}
        {!isMobile && open && <Box sx={{ textAlign: "center", mt: 3 }}></Box>}
      </Drawer>
    </Box>
  );
}
