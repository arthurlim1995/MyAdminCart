"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SnackbarProvider, enqueueSnackbar } from "notistack";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import EmailIcon from "@mui/icons-material/Email";
import { LoginData, loginSchema } from "@/validators/Login.validator";
import { useRouter } from "next/navigation";
import mainTheme from "@/theme/theme";

const LoginPage = () => {
  //   const [email, setEmail] = useState("");
  //   const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const loginOnPress = async (d: LoginData) => {
    console.log("email", d.email);
    console.log("password", d.password);

    // if (!d.email || !d.password) {
    //   setError("Please fill in all fields.");
    //   return;
    // }

    setError("");
    setLoading(true);
    await new Promise((t) => setTimeout(t, 1800));
    setLoading(false);

    enqueueSnackbar(`Welcome back, ${d.email}!`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "center" },
      autoHideDuration: 3000,
    });
    await new Promise((t) => setTimeout(t, 600));
    // alert(`Welcome back, ${d.email}!`);
    router.push("/admin");
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <ThemeProvider theme={mainTheme}>
      <SnackbarProvider maxSnack={3}>
        <Box sx={styles.mainBox}>
          <Box sx={styles.subBox}>
            <Paper elevation={0} sx={styles.paperContainer}>
              <Box sx={styles.headerContainer}>
                <Box sx={styles.subHeaderContainer}>
                  <ShoppingCartIcon sx={styles.shoppingIcon} />
                </Box>
                <Typography variant="h4" color="text.primary" gutterBottom>
                  MyAdminCart
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Sign in to your dashboard
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={styles.errorMsg}>
                  {error}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={handleSubmit(loginOnPress)}
                noValidate
              >
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Email address"
                      type="email"
                      autoComplete="email"
                      error={!!errors.email}
                      helperText={errors.email?.message}
                      sx={{ mb: 2 }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <EmailIcon sx={styles.formIcon} />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
                />

                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      // value={password}
                      // onChange={(e) => setPassword(e.target.value)}
                      error={!!errors.password}
                      helperText={errors.password?.message}
                      sx={{ mb: 1.5 }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <LockOutlinedIcon sx={styles.formIcon} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                                size="small"
                                sx={styles.formIcon}
                              >
                                {!showPassword ? (
                                  <VisibilityOff fontSize="small" />
                                ) : (
                                  <Visibility fontSize="small" />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  sx={styles.submitBtn}
                >
                  {loading ? (
                    <CircularProgress size={22} sx={styles.subBtnLoading} />
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </Box>
            </Paper>

            <Typography
              variant="caption"
              color="text.secondary"
              textAlign="center"
              display="block"
              sx={styles.copyrightFont}
            >
              © 2026 MyAdminCart · All rights reserved
            </Typography>
          </Box>
        </Box>
      </SnackbarProvider>
    </ThemeProvider>
  );
};

const styles = {
  mainBox: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    px: 2,
    fontFamily: mainTheme.typography.fontFamily ?? "sans-serif",
    backgroundColor: mainTheme.palette.background.default,
  },
  subBox: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: 460,
  },
  paperContainer: {
    p: { xs: 3, sm: 5 },
    background: "rgba(18, 21, 31, 0.85)",
    border: "1px solid rgba(255,255,255,0.09)",
  },
  headerContainer: {
    textAlign: "center",
    mb: 4,
  },
  subHeaderContainer: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 64,
    height: 64,
    borderRadius: "18px",
    background: "linear-gradient(135deg, #d92cf3 0%, #a974a6 100%)",
    mb: 2,
  },
  shoppingIcon: {
    fontSize: 32,
    color: "#fff",
  },
  errorMsg: {
    mb: 2,
    borderRadius: 2,
  },
  formIcon: {
    fontSize: 18,
    color: "text.secondary",
  },
  copyrightFont: {
    mt: 3,
    opacity: 0.5,
  },
  subBtnLoading: {
    color: "rgba(255,255,255,0.7)",
  },
  submitBtn: {
    py: 1,
    mb: 3,
    background: "linear-gradient(135deg, #d92cf3 0%, #a974a6 100%)",
    "&:hover": {
      background: "linear-gradient(135deg, #ef8ffd 0%, #ccaacb 100%)",
    },
  },
};

export default LoginPage;
