"use client";

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import { useReducedMotion } from "motion/react";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";

type FaqItem = { readonly question: string; readonly answer: string };

/** One-open-at-a-time FAQ built on MUI Accordion (keyboard + ARIA handled by MUI). */
export function StudioFaq({ items }: { items: readonly FaqItem[] }) {
  const reduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Box sx={{ borderTop: 1, borderColor: "divider" }}>
      {items.map((item, index) => (
        <Accordion
          key={item.question}
          expanded={openIndex === index}
          onChange={(_, expanded) => setOpenIndex(expanded ? index : null)}
          slotProps={{ transition: { timeout: reduceMotion ? 0 : 380 } }}
        >
          <AccordionSummary expandIcon={<Plus size={18} aria-hidden="true" />}>
            {item.question}
          </AccordionSummary>
          <AccordionDetails>{item.answer}</AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
