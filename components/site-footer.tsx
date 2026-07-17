import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppLink } from "@/components/app-link";
import { Logo } from "@/components/logo";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";

const linkSx = {
  color: "text.secondary",
  textDecoration: "none",
  fontSize: "0.875rem",
  lineHeight: 1.6,
  "&:hover": { color: "primary.main" },
} as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { footer, contact, brand } = siteContent;

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.paper",
        borderTop: 1,
        borderColor: "divider",
        mt: "auto",
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 }, px: { xs: 2, sm: 3 } }}>
        <Grid container spacing={{ xs: 4, md: 5 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={1.5}>
              <Logo size={40} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {brand.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
                {footer.blurb}
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography variant="overline" color="text.secondary" sx={{ mb: 1.5, display: "block" }}>
              Studio
            </Typography>
            <Stack spacing={1}>
              <AppLink href="/services" sx={linkSx}>
                Services
              </AppLink>
              <AppLink href="/about" sx={linkSx}>
                About
              </AppLink>
              <AppLink href="/pricing" sx={linkSx}>
                Pricing
              </AppLink>
              <AppLink href="/support" sx={linkSx}>
                Support me
              </AppLink>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 3 }}>
            <Typography variant="overline" color="text.secondary" sx={{ mb: 1.5, display: "block" }}>
              Contact
            </Typography>
            <Stack spacing={1}>
              <AppLink href={contact.projectStartHref} sx={linkSx}>
                Start a project
              </AppLink>
              <AppLink href={contact.emailHref} sx={linkSx}>
                {contact.email}
              </AppLink>
              <AppLink href={contact.whatsappHref} external sx={linkSx}>
                WhatsApp
              </AppLink>
              <AppLink href={contact.instagramHref} external sx={linkSx}>
                {brand.instagramHandle}
              </AppLink>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography variant="overline" color="text.secondary" sx={{ mb: 1.5, display: "block" }}>
              Legal
            </Typography>
            <Stack spacing={1}>
              {legalPages.map((page) => (
                <AppLink key={page.href} href={page.href} sx={linkSx}>
                  {page.label}
                </AppLink>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: "divider" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}
        >
          <Typography variant="caption" color="text.secondary">
            © {year} Watermelon Web
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {footer.note}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
