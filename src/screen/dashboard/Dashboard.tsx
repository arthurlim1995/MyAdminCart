"use client";

import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, Paper } from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import { Chart, registerables } from "chart.js";
import { monthlyData, overviewData } from "@/mock/Dashboard.mock";
import OverviewCard from "@/components/OverviewCard";

Chart.register(...registerables);

type MetricKey = "products" | "sales" | "orders";

const Dashboard = () => {
  const [activeMetric, setActiveMetric] = useState<MetricKey>("sales");
  const [filter, setFilter] = useState<"3m" | "6m" | "1y">("6m");

  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  const iconMap: Record<string, React.ReactNode> = {
    InventoryIcon: <InventoryIcon />,
    ShoppingCartIcon: <ShoppingCartIcon />,
    PeopleIcon: <PeopleIcon />,
    AttachMoneyIcon: <AttachMoneyIcon />,
  };

  useEffect(() => {
    if (!chartRef.current) return;

    if (chartInstance.current) chartInstance.current.destroy();

    const data = monthlyData[filter];

    const datasets = [
      {
        type: "bar" as const,
        label: "Orders",
        data: data.orders,
        backgroundColor:
          activeMetric === "orders"
            ? "rgba(245,166,35,0.7)"
            : "rgba(255,255,255,0.06)",
        borderRadius: 6,
        yAxisID: "y1",
      },
      {
        type: "line" as const,
        label: "Sales",
        data: data.sales,
        borderColor:
          activeMetric === "sales" ? "#E85D75" : "rgba(232,93,117,0.3)",
        backgroundColor: "transparent",
        pointRadius: 4,
        tension: 0.4,
        yAxisID: "y2",
      },
      {
        type: "line" as const,
        label: "Products",
        data: data.products,
        borderColor:
          activeMetric === "products" ? "#60a5fa" : "rgba(96,165,250,0.25)",
        backgroundColor: "transparent",
        pointRadius: 4,
        tension: 0.4,
        yAxisID: "y1",
      },
    ];

    chartInstance.current = new Chart(chartRef.current, {
      type: "bar",
      data: { labels: data.labels, datasets },
      options: { responsive: true, maintainAspectRatio: false },
    });

    return () => chartInstance.current?.destroy();
  }, [filter, activeMetric]);

  const cardContent = () => {
    return overviewData.map((i) => {
      return (
        <OverviewCard
          key={i.id}
          label={i.label}
          value={i.value}
          icon={iconMap[i.icon]}
          backgroundColor={i.bgColor}
        />
      );
    });
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700}>
        Overview
      </Typography>
      <Box sx={styles.mainBox}>{cardContent()}</Box>
      <Paper sx={styles.mainPaper}>
        <Box sx={styles.chartBox}>
          <canvas ref={chartRef} />
        </Box>
      </Paper>
    </Box>
  );
};

const styles = {
  mainBox: {
    display: "flex",
    gap: 2,
    flexWrap: "wrap",
    my: 3,
  },
  mainPaper: {
    p: 3,
    mb: 4,
  },
  chartBox: {
    height: 280,
  },
};

export default Dashboard;
