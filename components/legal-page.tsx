import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppLink } from "@/components/app-link";
import { JsonLd } from "@/components/json-ld";
import { LinkButton } from "@/components/link-button";
import { SiteFooter } from "@/components/site-footer";
import { legalConfig, legalPages } from "@/data/legal";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import styles from "@/app/legal.module.css";

type LegalPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  path: string;
  children: ReactNode;
};

export function LegalPage({ title, eyebrow, description, path, children }: LegalPageProps) {
  return (
    <>
      <Box component="main" id="main" sx={{ bgcolor: "background.default" }}>
        {/* Hero */}
        <Box
          component="header"
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            pt: { xs: 6, md: 8 },
            pb: { xs: 5, md: 7 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Stack spacing={2} sx={{ maxWidth: 720 }}>
              <Typography variant="overline" color="primary">
                {eyebrow}
              </Typography>
              <Typography variant="h1" component="h1">
                {title}
              </Typography>
              <Chip
                size="small"
                label={`Last updated · ${legalConfig.lastUpdated}`}
                variant="outlined"
                sx={{
                  alignSelf: "flex-start",
                  borderColor: "divider",
                  color: "text.secondary",
                  fontWeight: 500,
                }}
              />
              <Typography variant="subtitle1" color="text.secondary">
                {description}
              </Typography>
            </Stack>

            <Box
              component="aside"
              aria-label="Important legal note"
              sx={{
                mt: 4,
                maxWidth: 680,
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                bgcolor: "rgba(240, 90, 82, 0.06)",
                borderLeft: 3,
                borderLeftColor: "primary.main",
              }}
            >
              <Typography variant="overline" color="primary" sx={{ display: "block", mb: 1.25 }}>
                Plain-language note
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.25 }}>
                This page explains our standard business terms in plain language. It does not limit
                any rights you may have under South African law.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Watermelon Web currently operates as a sole proprietorship. Formal business
                registration is planned for a later stage, and these policies will be updated when
                that registration is complete.
              </Typography>
            </Box>
          </Container>
        </Box>

        {/* Body: sticky policy nav + article */}
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 5, md: 8 } }}>
          <Box
            sx={{
              display: "grid",
              gap: { xs: 4, md: 6 },
              gridTemplateColumns: { xs: "1fr", md: "220px minmax(0, 1fr)" },
              alignItems: "start",
            }}
          >
            <Box
              component="nav"
              aria-label="Legal pages"
              sx={{
                position: { md: "sticky" },
                top: { md: 88 },
                p: 2.5,
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            >
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{ display: "block", mb: 1.5 }}
              >
                Policies
              </Typography>
              <Stack spacing={0.5} component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
                {legalPages.map((page) => {
                  const active = page.href === path;
                  return (
                    <Box component="li" key={page.href}>
                      <Box
                        component="a"
                        href={page.href}
                        aria-current={active ? "page" : undefined}
                        sx={{
                          display: "block",
                          px: 1.5,
                          py: 1,
                          borderRadius: 2,
                          textDecoration: "none",
                          fontSize: "0.9rem",
                          fontWeight: active ? 650 : 500,
                          color: active ? "primary.main" : "text.secondary",
                          bgcolor: active ? "rgba(240, 90, 82, 0.1)" : "transparent",
                          transition: "background 160ms ease, color 160ms ease",
                          "&:hover": {
                            color: "primary.main",
                            bgcolor: "rgba(255,255,255,0.04)",
                          },
                        }}
                      >
                        {page.shortLabel}
                      </Box>
                    </Box>
                  );
                })}
              </Stack>

              <Divider sx={{ my: 2 }} />

              <AppLink
                href={legalConfig.contactEmailHref}
                sx={{
                  display: "block",
                  fontSize: "0.8125rem",
                  color: "text.secondary",
                  textDecoration: "none",
                  "&:hover": { color: "primary.main" },
                }}
              >
                Questions? Email us
              </AppLink>
            </Box>

            <Box
              component="article"
              sx={{
                maxWidth: 760,
                "& > section + section": {
                  mt: 2,
                },
              }}
            >
              {children}
            </Box>
          </Box>
        </Container>

        {/* CTA */}
        <Box
          sx={{
            borderTop: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            py: { xs: 6, md: 8 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={3}
              sx={{ alignItems: { sm: "center" }, justifyContent: "space-between" }}
            >
              <Box>
                <Typography variant="overline" color="primary" sx={{ display: "block", mb: 1 }}>
                  Need clarity?
                </Typography>
                <Typography variant="h2" component="h2" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" } }}>
                  Questions about these terms?
                </Typography>
              </Box>
              <LinkButton href={legalConfig.contactEmailHref} variant="contained" size="large">
                Email Watermelon Web
              </LinkButton>
            </Stack>
          </Container>
        </Box>
      </Box>

      <JsonLd
        id={`watermelon-${path.slice(1).replaceAll("/", "-")}-structured-data`}
        data={getWebPageStructuredData({
          path,
          name: title,
          description,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: title, url: absoluteUrl(path) },
          ],
        })}
      />
      <SiteFooter />
    </>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Box
      component="section"
      id={id}
      className={styles.section}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        scrollMarginTop: 96,
      }}
    >
      <Typography
        variant="h3"
        component="h2"
        sx={{
          mb: 2,
          fontSize: { xs: "1.15rem", sm: "1.25rem" },
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </Typography>
      <Box className={styles.sectionBody}>{children}</Box>
    </Box>
  );
}
