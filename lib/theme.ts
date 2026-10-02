"use client";

import { createTheme, alpha } from "@mui/material/styles";

/**
 * Watermelon Web — light editorial Material theme.
 * Tokens mirror the live site: warm paper, near-black ink, forest green and a rust accent.
 */
const ink = "#20241f";
const inkSoft = "#62675e";
const paper = "#f5f3ed";
const card = "#faf9f5";
const line = "#d4d6cc";
const forest = "#1d3529";
const forestLight = "#334b3d";
const rust = "#a34838";
const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: { main: ink, light: forestLight, dark: forest, contrastText: paper },
    secondary: { main: rust, light: "#c0614f", dark: "#86392c", contrastText: "#fff" },
    background: { default: paper, paper: card },
    text: { primary: ink, secondary: inkSoft, disabled: alpha(ink, 0.38) },
    divider: line,
    success: { main: "#3d9b6e" },
    error: { main: "#bd3a32" },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: ["var(--font-ui)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"].join(","),
    h1: { fontFamily: "var(--font-display)", fontWeight: 400, letterSpacing: "-0.035em" },
    h2: { fontFamily: "var(--font-display)", fontWeight: 400, letterSpacing: "-0.03em" },
    h3: { fontFamily: "var(--font-display)", fontWeight: 400, letterSpacing: "-0.02em" },
    button: { textTransform: "none", fontWeight: 750, letterSpacing: "-0.01em" },
    overline: { fontFamily: "var(--font-code)", fontSize: "0.65rem", letterSpacing: "0.16em" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: paper, color: ink },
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
          borderRadius: 999,
          paddingInline: 22,
          fontSize: "0.92rem",
          transition: `transform 200ms ${ease}, background-color 200ms ease, border-color 200ms ease, color 200ms ease`,
          "&:hover": { transform: "translateY(-1px)" },
          "&:focus-visible": { outline: `2px solid ${ink}`, outlineOffset: 3 },
          "& .MuiButton-endIcon, & .MuiButton-startIcon": { transition: `transform 220ms ${ease}` },
          "&:hover .MuiButton-endIcon": { transform: "translateX(4px)" },
          "&.MuiButton-containedPrimary:hover": { backgroundColor: forestLight },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "background-color 120ms ease, border-color 120ms ease",
            "&:hover, &:hover .MuiButton-endIcon": { transform: "none" },
          },
        },
        outlined: {
          borderColor: alpha(ink, 0.28),
          color: ink,
          "&:hover": { borderColor: alpha(ink, 0.5), backgroundColor: alpha(ink, 0.04) },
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
          "&&": { margin: 0, border: `1px solid ${line}`, borderRadius: 4 },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          minHeight: 52,
          backgroundColor: paper,
          color: ink,
          fontSize: "0.92rem",
          fontWeight: 750,
          letterSpacing: "-0.02em",
          textTransform: "none",
          transition: `background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ${ease}`,
          "&:hover": { backgroundColor: alpha(ink, 0.04), borderColor: alpha(ink, 0.3), transform: "translateY(-1px)" },
          "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: rust, borderColor: rust, color: "#fff" },
          "&.Mui-focusVisible": { outline: `2px solid ${ink}`, outlineOffset: 2 },
          "@media (prefers-reduced-motion: reduce)": { "&:hover": { transform: "none" } },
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
          color: inkSoft,
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          "&.Mui-focused": { color: ink },
        },
      },
    },
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        root: {
          backgroundColor: "#fff",
          fontSize: "1rem",
          fontWeight: 600,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: line, top: 0 },
          "& .MuiOutlinedInput-notchedOutline legend": { display: "none" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: alpha(ink, 0.35) },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: ink, borderWidth: 1 },
          "&.Mui-focused": { boxShadow: `0 0 0 3px ${alpha(ink, 0.08)}` },
        },
        input: {
          minHeight: 48,
          boxSizing: "border-box",
          paddingBlock: 0,
          paddingInline: 14,
          "&::placeholder": { color: alpha(ink, 0.4), opacity: 1, fontWeight: 500 },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: { marginInline: 0, marginTop: 7, color: inkSoft, fontSize: "0.75rem" },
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
          "&.Mui-focusVisible": { backgroundColor: "transparent", outline: `2px solid ${ink}`, outlineOffset: 2 },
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
        root: { maxWidth: "40rem", padding: "0 28px 26px 0", fontSize: "1.0625rem", lineHeight: 1.65, color: inkSoft },
      },
    },
  },
});

export type AppTheme = typeof theme;
