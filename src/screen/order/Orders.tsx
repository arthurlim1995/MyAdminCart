"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { setSelectedOrder } from "@/slice/Order.reducer";
import { OrderStatus } from "@/interface/Order.interface";
import { fetchOrdersAction } from "@/sagas/Order.saga";
import { useAppDispatch, useAppSelector } from "@/lib/redux/Hooks";
import moment from "moment";
import { DateTimeFormat } from "@/constant/DateTimeFormat.constant";
import OrderFilter from "./OrderFilter";
import { STATUS_COLORS } from "@/constant/Order.constant";
import OrderDetails from "./OrderDetails";

type SortField = "id" | "date" | "total" | "customerName";
type SortDir = "asc" | "desc";

const OrdersScreen = () => {
  const dispatch = useAppDispatch();

  const orders = useAppSelector((state) => state.orderScreen.orders);
  const loading = useAppSelector((state) => state.orderScreen.loading);
  const error = useAppSelector((state) => state.orderScreen.error);
  const selectedOrder = useAppSelector(
    (state) => state.orderScreen.selectedOrder
  );

  console.log("selectedOrder", selectedOrder);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "All">("All");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  useEffect(() => {
    dispatch(fetchOrdersAction());
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const processed = useMemo(() => {
    let result = [...orders];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          o.customerName.toLowerCase().includes(q) || String(o.id).includes(q)
      );
    }

    if (filterStatus !== "All") {
      result = result.filter((o) => o.status === filterStatus);
    }

    result.sort((a, b) => {
      let av = a[sortField];
      let bv = b[sortField];

      // date string comparison works fine with ISO format
      if (sortField === "date") {
        av = new Date(av).getTime();
        bv = new Date(bv).getTime();
      }

      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [orders, search, filterStatus, sortField, sortDir]);

  const statusBadge = (status: OrderStatus) => {
    return (
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.6,
          px: 1.2,
          py: 0.3,
          borderRadius: 1.5,
          fontSize: "0.72rem",
          fontWeight: 600,
          background: `${STATUS_COLORS[status]}22`,
          color: STATUS_COLORS[status],
          whiteSpace: "nowrap",
        }}
      >
        <Box
          sx={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            bgcolor: STATUS_COLORS[status],
          }}
        />
        {status}
      </Box>
    );
  };

  const btnOrderDetailOnPress = () => {
    dispatch(setSelectedOrder(null));
  };

  return (
    <Box>
      <Box sx={styles.headerContainer}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Orders
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {loading ? "Loading..." : `${orders.length} total orders`}
          </Typography>
        </Box>
        <Tooltip title="Refresh">
          <IconButton
            onClick={() => dispatch(fetchOrdersAction())}
            sx={styles.refreshIcon}
          >
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <OrderFilter
        search={setSearch}
        searchQuery={search}
        filterStatus={filterStatus}
        filterType={(e) => setFilterStatus(e as OrderStatus | "All")}
      />

      {error && (
        <Box sx={styles.errorMsg}>
          <Typography fontSize="0.85rem" color="#E85D75">
            {error}
          </Typography>
        </Box>
      )}

      <Paper elevation={0} sx={styles.tableContainer}>
        {loading ? (
          <Box sx={styles.loadingStyle}>
            <CircularProgress size={28} sx={styles.loadingColor} />
          </Box>
        ) : (
          <>
            <Box sx={styles.desktopTableContainer}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={styles.tableStyle}
                      onClick={() => handleSort("id")}
                    >
                      <Box sx={styles.tableHeader}>Order ID</Box>
                    </TableCell>
                    <TableCell
                      sx={styles.tableStyle}
                      onClick={() => handleSort("customerName")}
                    >
                      <Box sx={styles.tableHeader}>Customer</Box>
                    </TableCell>
                    <TableCell
                      sx={styles.tableStyle}
                      onClick={() => handleSort("date")}
                    >
                      <Box sx={styles.tableHeader}>Date</Box>
                    </TableCell>
                    <TableCell sx={styles.tableStyle}>Items</TableCell>
                    <TableCell
                      sx={styles.tableStyle}
                      onClick={() => handleSort("total")}
                    >
                      <Box sx={styles.tableHeader}>Total</Box>
                    </TableCell>
                    <TableCell sx={styles.tableStyle}>Status</TableCell>
                    <TableCell
                      sx={{ ...styles.tableStyle, cursor: "default" }}
                      align="right"
                    >
                      Details
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {processed.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        align="center"
                        sx={styles.emptyOrder}
                      >
                        No orders match your filters.
                      </TableCell>
                    </TableRow>
                  )}
                  {processed.map((order) => (
                    <TableRow key={order.id} sx={styles.tableRow}>
                      <TableCell sx={styles.orderID}>
                        #{String(order.id).padStart(4, "0")}
                      </TableCell>
                      <TableCell sx={styles.customerName}>
                        {order.customerName}
                      </TableCell>
                      <TableCell sx={styles.dateCount}>
                        {moment(order.date).format(DateTimeFormat.FORMAT_4)}
                      </TableCell>
                      <TableCell sx={styles.dateCount}>
                        {order.itemCount} item{order.itemCount > 1 ? "s" : ""}
                      </TableCell>
                      <TableCell sx={styles.totalFont}>
                        ${order.total.toFixed(2)}
                      </TableCell>
                      <TableCell>{statusBadge(order.status)}</TableCell>
                      <TableCell align="right">
                        <Box
                          onClick={() => dispatch(setSelectedOrder(order))}
                          sx={styles.viewBtn}
                        >
                          View
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>

            {/* MOBILE VIEW */}
            <Box sx={styles.mobileMainContainer}>
              {processed.length === 0 && (
                <Typography sx={styles.mobileEmptyOrder}>
                  No orders found.
                </Typography>
              )}
              {processed.map((order, idx) => (
                <Box
                  key={order.id}
                  onClick={() => dispatch(setSelectedOrder(order))}
                  sx={[
                    styles.mobileBoxContent,
                    {
                      borderBottom:
                        idx < processed.length - 1
                          ? "1px solid #ffffff14"
                          : "none",
                    },
                  ]}
                >
                  <Box sx={styles.mobileCustomerBox}>
                    <Typography
                      fontSize="0.85rem"
                      fontWeight={600}
                      color="text.primary"
                    >
                      {order.customerName}
                    </Typography>
                    {statusBadge(order.status)}
                  </Box>
                  <Box sx={styles.mobileTableContent}>
                    <Typography fontSize="0.75rem" color="text.secondary">
                      #{String(order.id).padStart(4, "0")}
                    </Typography>
                    <Typography fontSize="0.75rem" color="text.secondary">
                      {moment(order.date).format(DateTimeFormat.FORMAT_4)}
                    </Typography>
                    <Typography
                      fontSize="0.75rem"
                      fontWeight={600}
                      color="text.primary"
                    >
                      ${order.total.toFixed(2)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </>
        )}
      </Paper>

      <OrderDetails
        selectedOrder={selectedOrder}
        closeBtnOnPress={btnOrderDetailOnPress}
      />
    </Box>
  );
};

const styles = {
  tableStyle: {
    borderColor: "#ffffff80",
    color: "#8A8FA3",
    fontSize: "0.72rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    cursor: "pointer",
    userSelect: "none",
    whiteSpace: "nowrap",
    "&:hover": { color: "#F0EDE8" },
  },
  headerContainer: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 2,
    mb: 4,
  },
  refreshIcon: {
    color: "#8A8FA3",
    border: "1px solid #ffffff14",
    borderRadius: 2,
    "&:hover": {
      color: "#F0EDE8",
      borderColor: "#ffffff3A",
    },
  },
  errorMsg: {
    mb: 3,
    px: 2,
    py: 1.5,
    borderRadius: 2,
    background: "#e85d74",
    border: "1px solid #e85d75",
  },
  tableContainer: {
    background: "#12151F",
    border: "1px solid #FFFFFF12",
    borderRadius: 3,
    overflow: "hidden",
  },
  loadingStyle: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    py: 8,
  },
  loadingColor: {
    color: "#d92cf3",
  },
  desktopTableContainer: {
    display: {
      xs: "none",
      md: "block",
    },
    overflowX: "auto",
  },
  tableHeader: {
    display: "inline-flex",
    alignItems: "center",
  },
  tableRow: {
    "& td": {
      borderColor: "#FFFFFF0D",
      color: "#F0EDE8",
      fontSize: "0.85rem",
    },
    "&:hover": { background: "#FFFFFF05" },
    "&:last-child td": { border: 0 },
  },
  emptyOrder: {
    py: 5,
    color: "#8A8FA3",
    borderBottom: "none",
  },
  orderID: {
    fontFamily: "monospace",
    color: "#b3b4b5 !important",
  },
  dateCount: {
    color: "#8A8FA3 !important",
  },
  customerName: {
    fontWeight: 600,
    fontFamily: "monospace",
  },
  totalFont: {
    fontWeight: 600,
  },
  viewBtn: {
    display: "inline-flex",
    backgroundColor: "#d9d9d9",
    paddingX: 1,
    paddingY: 0.5,
    borderRadius: 1,
    fontWeight: "bold",
    fontFamily: "monospace",
    color: "black",
    cursor: "pointer",
  },
  mobileMainContainer: {
    display: { xs: "flex", md: "none" },
    flexDirection: "column",
  },
  mobileEmptyOrder: {
    py: 5,
    textAlign: "center",
    color: "#8A8FA3",
  },
  mobileBoxContent: {
    px: 2,
    py: 2,
    cursor: "pointer",
    "&:hover": { background: "#ffffff14" },
  },
  mobileCustomerBox: {
    display: "flex",
    justifyContent: "space-between",
    mb: 0.5,
  },
  mobileTableContent: {
    display: "flex",
    gap: 2,
  },
};

export default OrdersScreen;
