"use client";

import React from "react";
import { Box, Drawer } from "@mui/material";
import SidebarContent, { NavPage } from "./SideBarContent";

interface Props {
  activePage: NavPage;
  onNav: (p: NavPage) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

const Sidebar = ({ activePage, onNav, mobileOpen, setMobileOpen }: Props) => {
  return (
    <>
      <Box
        sx={[
          styles.contentContainer,
          {
            display: styles.desktopDisplay,
          },
        ]}
      >
        <SidebarContent activePage={activePage} onNav={onNav} />
      </Box>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={[
          styles.mobileMenu,
          {
            display: styles.mobileDisplay,
          },
        ]}
      >
        <SidebarContent activePage={activePage} onNav={onNav} />
      </Drawer>
    </>
  );
};

const styles = {
  desktopDisplay: {
    xs: "none",
    md: "flex",
  },
  mobileDisplay: {
    xs: "block",
    md: "none",
  },
  contentContainer: {
    width: 220,
    flexShrink: 0,
    flexDirection: "column",
    borderRight: "1px solid grey",
    background: "#0e1119",
  },
  mobileMenu: {
    "& .MuiDrawer-paper": {
      width: 220,
      background: "#0e1119",
      borderRight: "1px solid grey",
    },
  },
};

export default Sidebar;
