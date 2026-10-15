"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion, useReducedMotion } from "motion/react";

export type ProjectItem = {
  title: string;
  domain: string;
  href: string;
};

type ProjectListProps = {
  projects: readonly ProjectItem[];
};

export function ProjectList({ projects }: ProjectListProps) {
  const reduce = useReducedMotion();

  return (
    <Box
      component="ul"
      sx={{
        listStyle: "none",
        m: 0,
        p: 0,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      {projects.map((project, i) => (
        <Box
          key={project.domain}
          component={motion.li}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Box
            component={motion.a}
            href={project.href}
            target="_blank"
            rel="noreferrer"
            whileHover={reduce ? undefined : { x: 6 }}
            whileTap={reduce ? undefined : { scale: 0.995 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              py: { xs: 2.5, md: 3.25 },
              px: { xs: 0.5, md: 1 },
              textDecoration: "none",
              color: "inherit",
              borderRadius: 1,
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: "100%",
                bgcolor: "rgba(240, 90, 82, 0.08)",
                transform: "scaleX(0)",
                transformOrigin: "left center",
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                zIndex: 0,
              },
              "&:hover::before": {
                transform: "scaleX(1)",
              },
              "&:hover .project-arrow": {
                color: "primary.main",
                transform: "translate(3px, -3px)",
              },
              "&:hover .project-domain": {
                color: "primary.light",
              },
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 0.5, sm: 3 }}
              sx={{ position: "relative", zIndex: 1, minWidth: 0, alignItems: { sm: "baseline" } }}
            >
              <Typography
                variant="caption"
                color="primary"
                sx={{ fontVariantNumeric: "tabular-nums", minWidth: 28, fontWeight: 700 }}
              >
                {String(i + 1).padStart(2, "0")}
              </Typography>
              <Typography
                variant="h4"
                component="span"
                sx={{
                  fontSize: { xs: "1.15rem", md: "1.35rem" },
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                }}
              >
                {project.title}
              </Typography>
              <Typography
                className="project-domain"
                variant="body2"
                color="text.secondary"
                sx={{
                  transition: "color 200ms ease",
                  fontFamily: "var(--font-mono), ui-monospace, monospace",
                  fontSize: "0.85rem",
                }}
              >
                {project.domain}
              </Typography>
            </Stack>
            <ArrowOutwardIcon
              className="project-arrow"
              sx={{
                fontSize: 20,
                color: "text.secondary",
                flexShrink: 0,
                position: "relative",
                zIndex: 1,
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease",
              }}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
