"use client";

import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Select,
  MenuItem,
  Button,
  IconButton,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  InputAdornment,
  FormControl,
  InputLabel,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import { Category, Product, Status } from "@/interface/Product.interface";
import { emptyProduct, itemProduct } from "@/mock/Product.mock";
import {
  productCategory,
  productCategoryColors,
} from "@/constant/Product.constant";
import DeleteDialog from "./ProductDeleteDialog";
import ProductDetail from "./ProductDetail";

const statusColor = (s: Status) => (s === "Active" ? "#22c55e" : "#E85D75");

let nextId = itemProduct.length + 1;

const ProductScreen = () => {
  const [products, setProducts] = useState<Product[]>(itemProduct);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "All">("All");
  const [filterStatus, setFilterStatus] = useState<Status | "All">("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(emptyProduct);
  const [deleteConfirm, setDeleteConfirm] = useState<Product | null>(null);
  const [formError, setFormError] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchCat =
        filterCategory === "All" || p.category === filterCategory;
      const matchStatus = filterStatus === "All" || p.status === filterStatus;
      return matchSearch && matchCat && matchStatus;
    });
  }, [products, search, filterCategory, filterStatus]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyProduct);
    setFormError("");
    setDialogOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description,
      category: p.category,
      price: p.price,
      stock: p.stock,
      status: p.status,
      image: p.image ?? "",
    });
    setFormError("");
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      setFormError("Product name is required.");
      return;
    }
    if (form.price < 0 || form.stock < 0) {
      setFormError("Price and stock can't be negative.");
      return;
    }

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingId ? { ...p, ...form } : p))
      );
    } else {
      setProducts((prev) => [...prev, { id: nextId++, ...form }]);
    }

    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (!deleteConfirm) return;
    setProducts((prev) => prev.filter((p) => p.id !== deleteConfirm.id));
    setDeleteConfirm(null);
  };

  return (
    <Box>
      <Box sx={styles.headerContainer}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Products
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {products.length} total ·{" "}
            {products.filter((p) => p.status === "Active").length} active
            product
          </Typography>
        </Box>
        <Button
          onClick={openCreate}
          variant="contained"
          startIcon={<AddIcon />}
          sx={styles.addProductBtn}
        >
          Add Product
        </Button>
      </Box>

      <Box sx={styles.filterContainer}>
        <TextField
          placeholder="Search products..."
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={styles.searchFieldContainer}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={styles.searchIcon} />
                </InputAdornment>
              ),
            },
          }}
        />

        <FormControl size="small" sx={styles.statusCategoryContainer}>
          <InputLabel>Category</InputLabel>
          <Select
            label="Category"
            value={filterCategory}
            onChange={(e) =>
              setFilterCategory(e.target.value as Category | "All")
            }
          >
            <MenuItem value="All">All Categories</MenuItem>
            {productCategory.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={styles.statusCategoryContainer}>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as Status | "All")}
          >
            <MenuItem value="All">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Paper elevation={0} sx={styles.tablePaperMainContainer}>
        <Box sx={styles.tableBoxContainer}>
          <Table>
            <TableHead>
              <TableRow sx={styles.tableRowHeader}>
                <TableCell>Product</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                    sx={styles.emptyProduct}
                  >
                    No products found.
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((p) => (
                <TableRow key={p.id} sx={styles.tableContentContainer}>
                  <TableCell>
                    <Box sx={styles.tableContentProduct}>
                      <Box>
                        <Typography
                          fontSize="0.85rem"
                          fontWeight={600}
                          color="text.primary"
                        >
                          {p.name}
                        </Typography>
                        <Typography
                          fontSize="0.75rem"
                          color="text.secondary"
                          sx={{ mt: 0.2 }}
                        >
                          {p.description}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box
                      sx={[
                        styles.tableContentCategory,
                        {
                          background: `${productCategoryColors[p.category]}22`,
                          color: productCategoryColors[p.category],
                        },
                      ]}
                    >
                      {p.category}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>
                    ${p.price.toFixed(2)}
                  </TableCell>
                  <TableCell
                    sx={{
                      color: p.stock === 0 ? "#E85D75 !important" : "inherit",
                    }}
                  >
                    {p.stock === 0 ? "Out of stock" : p.stock}
                  </TableCell>
                  <TableCell>
                    <Box
                      sx={[
                        styles.tableContentStatusContainer,
                        {
                          background: `${statusColor(p.status)}22`,
                          color: statusColor(p.status),
                        },
                      ]}
                    >
                      <Box
                        sx={[
                          styles.tableContentStatusSubContainer,
                          {
                            bgcolor: statusColor(p.status),
                          },
                        ]}
                      />
                      {p.status}
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => openEdit(p)}
                      sx={styles.editIconBtn}
                    >
                      <EditIcon sx={styles.editIcon} />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => setDeleteConfirm(p)}
                      sx={styles.delelteIconBtn}
                    >
                      <DeleteIcon sx={styles.deleteIcon} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        {/* MOBILE VIEW */}
        <Box sx={styles.mobileContainer}>
          {filtered.length === 0 && (
            <Typography sx={styles.mobileEmptyProd}>
              No products found.
            </Typography>
          )}
          {filtered.map((p, idx) => (
            <Box
              key={p.id}
              sx={[
                styles.mobileContent,
                {
                  borderBottom:
                    idx < filtered.length - 1
                      ? "1px solid rgba(255,255,255,0.05)"
                      : "none",
                },
              ]}
            >
              <Box sx={styles.mobileContentTable}>
                <Typography
                  fontSize="0.85rem"
                  fontWeight={600}
                  color="text.primary"
                  noWrap
                >
                  {p.name}
                </Typography>
                <Box sx={styles.mobileProd}>
                  <Typography fontSize="0.75rem" color="text.secondary">
                    ${p.price}
                  </Typography>
                  <Typography fontSize="0.75rem" color="text.secondary">
                    ·
                  </Typography>
                  <Typography
                    fontSize="0.75rem"
                    sx={{ color: statusColor(p.status) }}
                  >
                    {p.status}
                  </Typography>
                  <Typography fontSize="0.75rem" color="text.secondary">
                    ·
                  </Typography>
                  <Typography fontSize="0.75rem" color="text.secondary">
                    {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                  </Typography>
                </Box>
              </Box>
              <Box>
                <IconButton
                  size="small"
                  onClick={() => openEdit(p)}
                  sx={styles.mobileIconBtn}
                >
                  <EditIcon sx={styles.mobileIcon} />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => setDeleteConfirm(p)}
                  sx={styles.mobileIconBtn}
                >
                  <DeleteIcon sx={styles.mobileIcon} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>

      <ProductDetail
        dialogOpen={dialogOpen}
        onDialogClose={() => setDialogOpen(false)}
        formError={formError}
        editingId={editingId}
        handleSave={handleSave}
        form={form}
        setForm={setForm}
      />

      <DeleteDialog
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        item={deleteConfirm}
        handleDelete={handleDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </Box>
  );
};

const styles = {
  headerContainer: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 2,
    mb: 4,
  },
  addProductBtn: {
    background: "linear-gradient(135deg, #d92cf3, #a974a6)",
    fontWeight: 600,
    borderRadius: 2,
    textTransform: "none",
    "&:hover": {
      background: "linear-gradient(135deg, #e476f5, #ed98fa)",
    },
  },
  filterContainer: {
    display: "flex",
    gap: 1.5,
    flexWrap: "wrap",
    mb: 3,
  },
  searchIcon: {
    fontSize: 18,
    color: "#8A8FA3",
  },
  searchFieldContainer: {
    minWidth: 220,
    flex: 1,
  },
  statusCategoryContainer: {
    minWidth: 150,
  },
  tablePaperMainContainer: {
    background: "#12151F",
    border: "1px solid #1E2130",
    borderRadius: 3,
    overflow: "hidden",
  },
  tableBoxContainer: {
    display: {
      xs: "none",
      md: "block",
    },
    overflowX: "auto",
  },
  tableRowHeader: {
    "& th": {
      borderColor: "#1C1F2D",
      color: "#8A8FA3",
      fontSize: "0.72rem",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },
  },
  emptyProduct: {
    py: 5,
    color: "#8A8FA3",
    borderBottom: "none",
  },
  tableContentContainer: {
    "& td": {
      borderColor: "#1A1D27",
      fontSize: "0.85rem",
      color: "#F0EDE8",
    },
    "&:hover": { background: "#161922" },
    "&:last-child td": { border: 0 },
  },
  tableContentProduct: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
  },
  tableContentCategory: {
    display: "inline-block",
    px: 1.2,
    py: 0.3,
    borderRadius: 1.5,
    fontSize: "0.72rem",
    fontWeight: 600,
  },
  tableContentStatusContainer: {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.6,
    px: 1.2,
    py: 0.3,
    borderRadius: 1.5,
    fontSize: "0.72rem",
    fontWeight: 600,
  },
  tableContentStatusSubContainer: {
    width: 5,
    height: 5,
    borderRadius: "50%",
  },
  editIconBtn: {
    color: "#8A8FA3",
    "&:hover": { color: "#F5A623" },
    mr: 0.5,
  },
  editIcon: {
    fontSize: 16,
  },
  delelteIconBtn: {
    color: "#8A8FA3",
    "&:hover": {
      color: "#E85D75",
    },
  },
  deleteIcon: {
    fontSize: 16,
  },
  mobileContainer: {
    display: {
      xs: "flex",
      md: "none",
    },
    flexDirection: "column",
    gap: 0,
  },
  mobileEmptyProd: {
    py: 5,
    textAlign: "center",
    color: "#8A8FA3",
  },
  mobileContent: {
    px: 2,
    py: 2,
    display: "flex",
    alignItems: "center",
    gap: 1.5,
  },
  mobileContentTable: {
    flex: 1,
    minWidth: 0,
  },
  mobileProd: {
    display: "flex",
    gap: 1,
    mt: 0.5,
    flexWrap: "wrap",
    alignItems: "center",
  },
  mobileIconBtn: {
    color: "#8A8FA3",
  },
  mobileIcon: {
    fontSize: 16,
  },
};

export default ProductScreen;
