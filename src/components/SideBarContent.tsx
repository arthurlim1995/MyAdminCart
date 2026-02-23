"use client";

import React from "react";
import { Box, Typography, Avatar, IconButton } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { useRouter } from "next/navigation";

export type NavPage = "Overview" | "Users" | "Orders" | "Products";

const navItems: { label: NavPage; icon: React.ReactNode; route: string }[] = [
  {
    label: "Overview",
    icon: <DashboardIcon fontSize="small" />,
    route: "/admin",
  },
  // {
  //   label: "Users",
  //   icon: <PeopleIcon fontSize="small" />,
  //   route: "/admin/users",
  // },
  {
    label: "Orders",
    icon: <ShoppingCartIcon fontSize="small" />,
    route: "/admin/order",
  },
  {
    label: "Products",
    icon: <InventoryIcon fontSize="small" />,
    route: "/admin/product",
  },
];

interface Props {
  activePage: NavPage;
  onNav: (p: NavPage) => void;
}

const SidebarContent = ({ activePage, onNav }: Props) => {
  const router = useRouter();

  return (
    <Box sx={styles.mainContainer}>
      <Box sx={styles.logoContainer}>
        <Box sx={styles.cartIconContainer}>
          <ShoppingCartIcon sx={styles.cartIcon} />
        </Box>
        <Typography
          fontWeight={700}
          fontSize="1rem"
          color="text.primary"
          noWrap
        >
          MyAdminCart
        </Typography>
      </Box>

      <Box sx={styles.menuContainer}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={styles.menuTitle}
        >
          Menu
        </Typography>

        {navItems.map(({ label, icon, route }) => {
          const isActive = activePage === label;
          return (
            <Box
              key={label}
              onClick={() => {
                onNav(label);
                router.push(route);
              }}
              sx={[
                styles.menuContent,
                {
                  backgroundColor: isActive ? "#d92cf320" : "transparent",
                  color: isActive ? "#d92cf3" : "#8A8FA3",
                  fontWeight: isActive ? 600 : 400,
                  transition: "all 0.15s",
                },
              ]}
            >
              {icon}
              <Typography
                fontSize="inherit"
                fontWeight="inherit"
                color="inherit"
              >
                {label}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Box sx={styles.avatarContainer}>
        <Avatar sx={styles.avatarStyle}>AD</Avatar>
        <Box sx={styles.avatarDetail}>
          <Typography
            fontSize="0.8rem"
            fontWeight={600}
            color="text.primary"
            noWrap
          >
            Admin
          </Typography>
          <Typography fontSize="0.7rem" color="text.secondary" noWrap>
            admin@myadmin.com
          </Typography>
        </Box>
        <IconButton
          size="small"
          sx={styles.iconBtn}
          onClick={() => router.push("/login")}
        >
          <LogoutIcon sx={styles.icon} />
        </IconButton>
      </Box>
    </Box>
  );
};

const styles = {
  mainContainer: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    py: 3,
    px: 2,
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    mb: 5,
    px: 1,
  },
  cartIconContainer: {
    width: 34,
    height: 34,
    borderRadius: "10px",
    background: "linear-gradient(135deg, #d92cf3, #a974a6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cartIcon: {
    fontSize: 17,
    color: "#fff",
  },
  menuContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 0.5,
    flex: 1,
  },
  menuTitle: {
    px: 1,
    mb: 1,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  menuContent: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    px: 1.5,
    py: 1.1,
    borderRadius: 2,
    cursor: "pointer",
  },
  avatarContainer: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    px: 1.5,
    py: 1.5,
    borderRadius: 2,
    background: "#171A24",
    border: "1px solid #1C1F2D",
  },
  avatarStyle: {
    width: 30,
    height: 30,
    bgcolor: "#1e2235",
    fontSize: 11,
    fontWeight: 700,
  },
  avatarDetail: {
    flex: 1,
    minWidth: 0,
  },
  iconBtn: {
    color: "text.secondary",
  },
  icon: {
    fontSize: 16,
  },
};

export default SidebarContent;
