import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { Product } from "@/interface/Product.interface";

interface DeleteDialogProps {
  open: boolean;
  onClose: () => void;
  item: Product | null;
  onCancel: () => void;
  handleDelete: () => void;
}

const DeleteDialog = ({
  open,
  onClose,
  item,
  handleDelete,
  onCancel,
}: DeleteDialogProps) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Delete product?</DialogTitle>
      <DialogContent>
        <Typography variant="body2">
          This will permanently remove{" "}
          <strong style={styles.itemHightlight}>{item?.name}</strong>
          .
          <br />
          This can't be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button onClick={handleDelete} variant="contained" color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const styles = {
  itemHightlight: {
    fontSize: 15,
    fontFamily: "monospace",
    color: "red",
  },
};

export default DeleteDialog;
