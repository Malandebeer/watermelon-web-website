"use client";

import { createTheme } from "@mui/material/styles";

/**
 * Watermelon Web Material theme. Palette values are the light hexes MUI needs
 * for its own maths; every visible colour in the overrides points at the CSS
 * variables in app/globals.css so the light theme follows DESIGN.md.
 */
const ink = "#202b25";
const inkSoft = "#606860";
const paper = "#f7f7f2";
const card = "#ffffff";
const line = "#bec8ba";
const melon = "#b84352";
const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: ink,
      light: "#3a3a3f",
      dark: "#000000",
      contrastText: paper,
    },
    secondary: {
      main: melon,
      light: "#ff6a7f",
      dark: "#d1123a",
      contrastText: ink,
    },
    background: { default: paper, paper: card },
    text: { primary: ink, secondary: inkSoft, disabled: "rgba(29,29,31,0.38)" },
    divider: line,
    success: { main: "#0f8a4e" },
    error: { main: "#c4142f" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: [
      "var(--font-ui)",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "sans-serif",
    ].join(","),
    h1: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      letterSpacing: "-0.045em",
    },
    h2: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      letterSpacing: "-0.04em",
    },
    h3: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      letterSpacing: "-0.025em",
    },
    button: {
      textTransform: "none",
      fontWeight: 550,
      letterSpacing: "-0.01em",
    },
    overline: {
      fontSize: "0.8125rem",
      letterSpacing: 0,
      textTransform: "none",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: "var(--canvas)", color: "var(--ink)" },
        "img, svg": { display: "block", maxWidth: "100%" },
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 48,
          borderRadius: 4,
          paddingInline: 22,
          fontSize: "0.92rem",
          transition: `transform 200ms ${ease}, background-color 200ms ease, border-color 200ms ease, color 200ms ease`,
          "&:hover": { transform: "translateY(-1px)" },
          "&:focus-visible": {
            outline: "2px solid var(--melon)",
            outlineOffset: 3,
          },
          "& .MuiButton-endIcon, & .MuiButton-startIcon": {
            transition: `transform 220ms ${ease}`,
          },
          "&:hover .MuiButton-endIcon": { transform: "translateX(4px)" },
          "&.MuiButton-containedPrimary": {
            backgroundColor: "var(--ink)",
            color: "var(--on-ink)",
          },
          "&.MuiButton-containedPrimary:hover": {
            backgroundColor: "var(--ink)",
            opacity: 0.88,
          },
          "&.Mui-disabled": {
            backgroundColor: "var(--surface)",
            color: "var(--ink-3)",
          },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "background-color 120ms ease, border-color 120ms ease",
            "&:hover, &:hover .MuiButton-endIcon": { transform: "none" },
          },
        },
        outlined: {
          borderColor: "var(--hairline-strong)",
          color: "var(--ink)",
          "&:hover": {
            borderColor: "var(--ink)",
            backgroundColor: "transparent",
          },
        },
        sizeLarge: { minHeight: 54, paddingInline: 24 },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 8,
        },
        grouped: {
          // Undo MUI's joined-group borders so each preset reads as its own tile.
          "&&": {
            margin: 0,
            border: "1px solid var(--hairline-strong)",
            borderRadius: 4,
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          minHeight: 52,
          backgroundColor: "var(--raised)",
          color: "var(--ink)",
          fontSize: "0.95rem",
          fontWeight: 550,
          letterSpacing: "-0.02em",
          textTransform: "none",
          transition: `background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ${ease}`,
          "&:hover": {
            backgroundColor: "var(--surface)",
            transform: "translateY(-1px)",
          },
          "&&.Mui-selected, &&.Mui-selected:hover": {
            backgroundColor: "var(--ink)",
            borderColor: "var(--ink)",
            color: "var(--on-ink)",
          },
          "&.Mui-focusVisible": {
            outline: "2px solid var(--melon)",
            outlineOffset: 2,
          },
          "@media (prefers-reduced-motion: reduce)": {
            "&:hover": { transform: "none" },
          },
        },
      },
    },
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: {
          position: "static",
          transform: "none",
          marginBottom: 7,
          color: "var(--ink-2)",
          fontSize: "0.875rem",
          fontWeight: 550,
          letterSpacing: "-0.005em",
          "&.Mui-focused": { color: "var(--ink)" },
        },
      },
    },
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        root: {
          backgroundColor: "var(--raised)",
          color: "var(--ink)",
          borderRadius: 8,
          fontSize: "1rem",
          fontWeight: 500,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--hairline-strong)",
            top: 0,
          },
          "& .MuiOutlinedInput-notchedOutline legend": { display: "none" },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--ink-3)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--ink)",
            borderWidth: 1,
          },
          "&.Mui-focused": {
            boxShadow:
              "0 0 0 4px color-mix(in oklab, var(--melon) 18%, transparent)",
          },
        },
        input: {
          minHeight: 48,
          boxSizing: "border-box",
          paddingBlock: 0,
          paddingInline: 14,
          "&::placeholder": {
            color: "var(--ink-3)",
            opacity: 1,
            fontWeight: 400,
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginInline: 0,
          marginTop: 7,
          color: "var(--ink-2)",
          fontSize: "0.8125rem",
        },
      },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          color: ink,
          borderBottom: `1px solid ${line}`,
          "&::before": { display: "none" },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          minHeight: 76,
          padding: 0,
          fontSize: "1.125rem",
          fontWeight: 500,
          lineHeight: 1.45,
          "&.Mui-focusVisible": {
            backgroundColor: "transparent",
            outline: `2px solid ${ink}`,
            outlineOffset: 2,
          },
        },
        content: { margin: "20px 22px 20px 0" },
        expandIconWrapper: {
          color: ink,
          transition: `transform 320ms ${ease}`,
          "&.Mui-expanded": { transform: "rotate(45deg)" },
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          maxWidth: "40rem",
          padding: "0 28px 26px 0",
          fontSize: "1.0625rem",
          lineHeight: 1.65,
          color: inkSoft,
        },
      },
    },
  },
});

export type AppTheme = typeof theme;
