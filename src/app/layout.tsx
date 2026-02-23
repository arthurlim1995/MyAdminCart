"use client";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "../theme/theme";
import { ReduxProvider } from "@/lib/redux/Provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
