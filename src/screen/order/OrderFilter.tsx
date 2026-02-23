import {
  Box,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { OrderStatus } from "@/interface/Order.interface";

interface OrderFilterType {
  searchQuery: string;
  search: (e: string) => void;
  filterStatus: string;
  filterType: (e: string) => void;
}

const OrderFilter = ({
  search,
  searchQuery,
  filterStatus,
  filterType,
}: OrderFilterType) => {
  return (
    <Box sx={styles.mainContainer}>
      <TextField
        placeholder="Search by name or order ID"
        size="small"
        value={searchQuery}
        onChange={(e) => search(e.target.value)}
        sx={styles.textContainer}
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

      <FormControl size="small" sx={styles.dropdownContainer}>
        <InputLabel>Status</InputLabel>
        <Select
          label="Status"
          value={filterStatus}
          onChange={(e) => filterType(e.target.value as OrderStatus | "All")}
        >
          <MenuItem value="All">All Status</MenuItem>
          <MenuItem value="Delivered">Delivered</MenuItem>
          <MenuItem value="Processing">Processing</MenuItem>
          <MenuItem value="Shipped">Shipped</MenuItem>
          <MenuItem value="Cancelled">Cancelled</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

const styles = {
  mainContainer: {
    display: "flex",
    gap: 1.5,
    flexWrap: "wrap",
    mb: 3,
  },
  textContainer: {
    minWidth: 240,
    flex: 1,
  },
  searchIcon: {
    fontSize: 18,
    color: "#8A8FA3",
  },
  dropdownContainer: {
    minWidth: 150,
  },
};

export default OrderFilter;
