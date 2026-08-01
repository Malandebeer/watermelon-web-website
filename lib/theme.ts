"use client";

import { createTheme, alpha } from "@mui/material/styles";

/**
 * Watermelon Web — light editorial Material theme.
 */
export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: "#ef474b",
      light: "#ff6b6e",
      dark: "#d63a3e",
      contrastText: "#fffdf7",
    },
    secondary: {
      main: "#b8e24a",
      light: "#d0f06e",
      dark: "#9bc42e",
      contrastText: "#151515",
    },
    background: {
      default: "#f4f1e8",
      paper: "#fffdf7",
    },
    text: {
      primary: "#151515",
      secondary: "#69665f",
      disabled: "rgba(21, 21, 21, 0.38)",
    },
    divider: "rgba(21, 21, 21, 0.12)",
    success: { main: "#3D9B6E" },
    error: { main: "#BD3A32" },
    grey: {
      50: "#F4F6F4",
      100: "#E2E8E4",
      200: "#C5CFC8",
      300: "#9AABA1",
      400: "#6F8377",
      500: "#4F6359",
      600: "#3A4A42",
      700: "#26342D",
      800: "#16221C",
      900: "#0B1410",
    },
  },
  shape: {
    borderRadius: 14,
  },
  spacing: 8,
  typography: {
    fontFamily: [
      "var(--font-ui)",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Roboto",
      "sans-serif",
    ].join(","),
    h1: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
      lineHeight: 1.05,
      letterSpacing: "-0.035em",
    },
    h2: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)",
      lineHeight: 1.12,
      letterSpacing: "-0.03em",
    },
    h3: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "1.35rem",
      lineHeight: 1.25,
      letterSpacing: "-0.02em",
    },
    h4: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "1.125rem",
      lineHeight: 1.3,
      letterSpacing: "-0.015em",
    },
    h5: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "1rem",
      lineHeight: 1.35,
    },
    h6: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "0.9375rem",
      lineHeight: 1.4,
    },
    subtitle1: {
      fontSize: "1.0625rem",
      lineHeight: 1.6,
      color: "#50685D",
    },
    subtitle2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
      fontWeight: 500,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.65,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.55,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    overline: {
      fontSize: "0.72rem",
      fontWeight: 600,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      lineHeight: 1.4,
    },
    caption: {
      fontSize: "0.8125rem",
      lineHeight: 1.45,
    },
  },
  shadows: [
    "none",
    "0 1px 2px rgba(0,0,0,0.24)",
    "0 2px 8px rgba(0,0,0,0.28)",
    "0 8px 24px rgba(0,0,0,0.32)",
    "0 16px 40px rgba(0,0,0,0.36)",
    "0 24px 56px rgba(0,0,0,0.4)",
    "0 32px 72px rgba(0,0,0,0.42)",
    "0 40px 88px rgba(0,0,0,0.44)",
    "0 48px 104px rgba(0,0,0,0.46)",
    "0 56px 120px rgba(0,0,0,0.48)",
    "0 64px 136px rgba(0,0,0,0.5)",
    "0 72px 152px rgba(0,0,0,0.5)",
    "0 80px 168px rgba(0,0,0,0.52)",
    "0 88px 184px rgba(0,0,0,0.52)",
    "0 96px 200px rgba(0,0,0,0.54)",
    "0 104px 216px rgba(0,0,0,0.54)",
    "0 112px 232px rgba(0,0,0,0.56)",
    "0 120px 248px rgba(0,0,0,0.56)",
    "0 128px 264px rgba(0,0,0,0.58)",
    "0 136px 280px rgba(0,0,0,0.58)",
    "0 144px 296px rgba(0,0,0,0.6)",
    "0 152px 312px rgba(0,0,0,0.6)",
    "0 160px 328px rgba(0,0,0,0.6)",
    "0 168px 344px rgba(0,0,0,0.62)",
    "0 176px 360px rgba(0,0,0,0.62)",
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#f4f1e8",
          color: "#151515",
        },
        "img, svg": {
          display: "block",
          maxWidth: "100%",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 20,
          paddingBlock: 10,
          fontSize: "0.9375rem",
          transition:
            "transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, background-color 200ms ease, border-color 200ms ease, color 200ms ease",
          "& .MuiButton-endIcon, & .MuiButton-startIcon": {
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          },
          "&:hover .MuiButton-endIcon": {
            transform: "translateX(4px)",
          },
          "&.MuiButton-containedPrimary": {
            boxShadow: "0 8px 28px rgba(239, 71, 75, 0.22)",
            "&:hover": {
              backgroundColor: "#d63a3e",
              boxShadow: "0 14px 36px rgba(239, 71, 75, 0.3)",
            },
            "&:active": {
              boxShadow: "0 4px 16px rgba(239, 71, 75, 0.2)",
            },
          },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "background-color 120ms ease, border-color 120ms ease",
            "&:hover .MuiButton-endIcon": {
              transform: "none",
            },
          },
        },
        sizeLarge: {
          paddingInline: 24,
          paddingBlock: 12,
        },
        outlined: {
          borderColor: "rgba(21,21,21,0.28)",
          color: "#151515",
          "&:hover": {
            borderColor: "rgba(21,21,21,0.5)",
            backgroundColor: alpha("#151515", 0.05),
            boxShadow: "0 8px 24px rgba(21,21,21,0.08)",
          },
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          border: "1px solid rgba(21,21,21,0.12)",
          backgroundImage: "none",
          backgroundColor: "#fffdf7",
          backdropFilter: "none",
          transition:
            "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 260ms ease",
          "@media (hover: hover)": {
            "&:hover": {
              transform: "translateY(-4px)",
              borderColor: "rgba(239,71,75,0.35)",
              boxShadow: "0 18px 48px rgba(21,21,21,0.08)",
            },
          },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "border-color 120ms ease",
            "&:hover": {
              transform: "none",
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          transition: "transform 180ms ease, border-color 180ms ease, background-color 180ms ease",
          "@media (hover: hover)": {
            "&:hover": {
              transform: "translateY(-1px)",
            },
          },
        },
        outlined: {
          borderColor: "rgba(21,21,21,0.14)",
          color: "#69665f",
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          boxShadow: "0 10px 28px rgba(0,0,0,0.4)",
          transition:
            "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, background-color 200ms ease",
          "&:hover": {
            transform: "translateY(-3px) scale(1.03)",
            boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
          },
          "&:active": {
            transform: "translateY(-1px) scale(0.98)",
          },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "background-color 120ms ease",
            "&:hover": {
              transform: "none",
            },
          },
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "transparent",
      },
      styleOverrides: {
        root: {
          backgroundColor: "rgba(244,241,232,0.86)",
          backdropFilter: "blur(16px) saturate(1.2)",
          WebkitBackdropFilter: "blur(16px) saturate(1.2)",
          borderBottom: "1px solid rgba(21,21,21,0.1)",
          color: "#151515",
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 64,
          "@media (min-width: 600px)": {
            minHeight: 68,
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        outlined: {
          borderColor: "rgba(21,21,21,0.12)",
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "lg",
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#f4f1e8",
          borderLeft: "1px solid rgba(21,21,21,0.1)",
        },
      },
    },
  },
});

export type AppTheme = typeof theme;
