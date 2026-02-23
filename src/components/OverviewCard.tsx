import { Box, Paper, Typography } from "@mui/material";

interface OverviewCardType {
  label: string;
  value: string;
  icon: React.ReactNode;
  backgroundColor: string;
}

const OverviewCard = ({
  label,
  value,
  icon,
  backgroundColor,
}: OverviewCardType) => (
  <Paper sx={styles.mainPaper}>
    <Box sx={styles.mainBox}>
      <Box sx={[styles.iconBox, { background: backgroundColor }]}>{icon}</Box>
    </Box>
    <Box>
      <Typography variant="h5" fontWeight={700}>
        {value}
      </Typography>
      <Typography variant="body2" sx={styles.label}>
        {label}
      </Typography>
    </Box>
  </Paper>
);

const styles = {
  mainPaper: {
    p: 3,
    flex: 1,
    minWidth: 160,
    display: "flex",
    flexDirection: "column",
    gap: 1.5,
  },
  mainBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    mt: 0.3,
  },
};

export default OverviewCard;
