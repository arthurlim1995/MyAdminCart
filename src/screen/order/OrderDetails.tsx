import { DateTimeFormat } from "@/constant/DateTimeFormat.constant";
import { STATUS_COLORS } from "@/constant/Order.constant";
import { OrderRow, OrderStatus } from "@/interface/Order.interface";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import moment from "moment";

interface OrderDataType {
  selectedOrder: OrderRow | null;
  closeBtnOnPress: () => void;
}

const OrderDetails = ({ selectedOrder, closeBtnOnPress }: OrderDataType) => {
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

  return (
    <Dialog
      open={!!selectedOrder}
      onClose={closeBtnOnPress}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: styles.mainDialogContainer,
        },
      }}
    >
      {selectedOrder && (
        <>
          <DialogTitle sx={styles.orderDetContainer}>
            <Box sx={styles.orderHeaderContainer}>
              <Box>
                <Typography fontWeight={700} color="text.primary">
                  Order #{String(selectedOrder.id).padStart(4, "0")}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {moment(selectedOrder.date).format(DateTimeFormat.FORMAT_10)}
                </Typography>
              </Box>
              {statusBadge(selectedOrder.status)}
            </Box>
          </DialogTitle>

          <DialogContent sx={styles.orderContent}>
            <Box sx={styles.customerNameContainer}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={styles.customerLabelStyle}
              >
                Customer
              </Typography>
              <Typography
                fontWeight={600}
                color="text.primary"
                sx={styles.customerNameStyle}
              >
                {selectedOrder.customerName}
              </Typography>
            </Box>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={styles.orderProductContainer}
            >
              Items ({selectedOrder.itemCount})
            </Typography>

            <Box sx={styles.productAmount}>
              {selectedOrder.products.map((p, i) => (
                <Box key={i} sx={styles.productAmtContent}>
                  <Typography fontSize="0.85rem" color="text.primary">
                    Product #{p.productId}
                  </Typography>
                  <Typography fontSize="0.82rem" color="text.secondary">
                    x{p.quantity}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={styles.productTotal}>
              <Typography fontWeight={600} color="text.secondary">
                Total
              </Typography>
              <Typography
                fontWeight={700}
                fontSize="1.1rem"
                color="text.primary"
              >
                ${selectedOrder.total.toFixed(2)}
              </Typography>
            </Box>
          </DialogContent>

          <DialogActions sx={styles.closeBtnContainer}>
            <Button onClick={closeBtnOnPress} sx={styles.closeBtnStyle}>
              Close
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
};

const styles = {
  mainDialogContainer: {
    background: "#12151F",
    border: "1px solid #FFFFFF14",
    borderRadius: 3,
  },
  orderDetContainer: {
    pb: 1,
  },
  orderHeaderContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderContent: {
    pt: "8px !important",
  },
  customerNameContainer: {
    mb: 3,
    p: 2,
    borderRadius: 2,
    background: "#FFFFFF10",
    border: "1px solid #FFFFFF14",
  },
  customerLabelStyle: {
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: "0.68rem",
  },
  customerNameStyle: {
    mt: 0.5,
  },
  orderProductContainer: {
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: "0.68rem",
    display: "block",
    mb: 1.5,
  },
  productAmount: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    mb: 3,
  },
  productAmtContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    px: 2,
    py: 1.2,
    borderRadius: 2,
    background: "#FFFFFF08",
  },
  productTotal: {
    display: "flex",
    justifyContent: "space-between",
    pt: 2,
    borderTop: "1px solid #FFFFFF12",
  },
  closeBtnContainer: {
    px: 3,
    pb: 3,
  },
  closeBtnStyle: {
    textTransform: "none",
    fontWeight: 600,
    borderRadius: 2,
    background: "linear-gradient(135deg, #d92cf3, #a974a6)",
    color: "#fff",
    "&:hover": {
      background: "linear-gradient(135deg, #e555f7, #bf8fbe)",
    },
  },
};

export default OrderDetails;
