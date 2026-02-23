"use client";

import React, { useState } from "react";
import { Box } from "@mui/material";
import Sidebar from "@/components/SideBar";
import { NavPage } from "@/components/SideBarContent";

interface Props {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: Props) => {
  //   const [isAuthenticated, setIsAuthenticated] = useState(false);
  //   const [isLoading, setIsLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePage, setActivePage] = useState<NavPage>("Overview");

  return (
    <Box sx={styles.mainBox}>
      <Sidebar
        activePage={activePage}
        onNav={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <Box sx={styles.subBox}>
        <Box sx={styles.boxContent}>{children}</Box>
      </Box>
    </Box>
  );
};

const styles = {
  mainBox: {
    display: "flex",
    minHeight: "100vh",
    background: "#0B0D14",
  },
  subBox: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  boxContent: {
    flex: 1,
    overflowY: "auto",
    p: { xs: 2, md: 4 },
  },
};

export default AdminLayout;
