import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Product } from "@/interface/Product.interface";
import { productCategory } from "@/constant/Product.constant";

interface ProductDialogProps {
  dialogOpen: boolean;
  onDialogClose: () => void;
  formError: string;
  editingId: number | null;
  handleSave: () => void;
  form: Omit<Product, "id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<Product, "id">>>;
}

const ProductDetail = ({
  dialogOpen,
  onDialogClose,
  form,
  setForm,
  formError,
  handleSave,
  editingId,
}: ProductDialogProps) => {
  return (
    <Dialog
      open={dialogOpen}
      onClose={onDialogClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          background: "#12151F",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 700, color: "text.primary", pb: 1 }}>
        {editingId ? "Edit Product" : "New Product"}
      </DialogTitle>

      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
          pt: "16px !important",
        }}
      >
        {formError && (
          <Typography
            fontSize="0.82rem"
            sx={{
              color: "#E85D75",
              background: "rgba(232,93,117,0.1)",
              px: 1.5,
              py: 1,
              borderRadius: 1.5,
            }}
          >
            {formError}
          </Typography>
        )}

        <TextField
          label="Product Name *"
          size="small"
          fullWidth
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />

        <TextField
          label="Description"
          size="small"
          fullWidth
          multiline
          rows={2}
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <FormControl size="small" fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              label="Category"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  category: e.target.value,
                }))
              }
            >
              {productCategory.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              label="Status"
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value }))
              }
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            label="Price ($)"
            size="small"
            type="number"
            fullWidth
            value={form.price}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                price: parseFloat(e.target.value) || 0,
              }))
            }
          />
          <TextField
            label="Stock Qty"
            size="small"
            type="number"
            fullWidth
            value={form.stock}
            onChange={(e) =>
              setForm((f) => ({ ...f, stock: parseInt(e.target.value) || 0 }))
            }
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button
          onClick={onDialogClose}
          sx={{
            color: "text.secondary",
            textTransform: "none",
            borderRadius: 2,
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #F5A623, #E85D75)",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 2,
            "&:hover": {
              background: "linear-gradient(135deg, #FFD166, #F5A623)",
            },
          }}
        >
          {editingId ? "Save Changes" : "Create Product"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDetail;
