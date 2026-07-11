import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { LinkButton } from "@/components/link-button";
import { SiteFooter } from "@/components/site-footer";
import { VideoBackground } from "@/components/video-background";
import { siteContent } from "@/data/site";

type PageHeroProps = {
  overline: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  /** Use cinematic video hero when a page specifically calls for it */
  cinematic?: boolean;
};

export function PageHero({
  overline,
  title,
  description,
  actions,
  cinematic = false,
}: PageHeroProps) {
  const content = (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 8, md: 10 } }}>
      <Stack spacing={2} sx={{ maxWidth: 720 }}>
        <Typography variant="overline" color="primary">
          {overline}
        </Typography>
        <Typography variant="h1" component="h1" sx={{ color: cinematic ? "#fff" : undefined }}>
          {title}
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{ color: cinematic ? "rgba(255,255,255,0.72)" : undefined }}
        >
          {description}
        </Typography>
        {actions}
      </Stack>
    </Container>
  );

  if (!cinematic) {
    return (
      <Box
        component="section"
        sx={{
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        {content}
      </Box>
    );
  }

  return (
    <Box component="section" className="film-grain" sx={{ position: "relative" }}>
      <VideoBackground
        src="/media/hero-loop.mp4"
        poster="/media/hero-poster.jpg"
        overlay={0.58}
        gradient="left"
        minHeight="auto"
      >
        {content}
      </VideoBackground>
    </Box>
  );
}

type PageSectionProps = {
  children: React.ReactNode;
  id?: string;
  paper?: boolean;
  narrow?: boolean;
};

export function PageSection({ children, id, paper, narrow }: PageSectionProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 6, md: 9 },
        bgcolor: paper ? "background.paper" : "background.default",
        borderTop: paper ? 1 : 0,
        borderColor: "divider",
      }}
    >
      <Container maxWidth={narrow ? "md" : "lg"} sx={{ px: { xs: 2, sm: 3 } }}>
        {children}
      </Container>
    </Box>
  );
}

type SectionHeadingProps = {
  overline?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ overline, title, description }: SectionHeadingProps) {
  return (
    <Stack spacing={1} sx={{ mb: 4, maxWidth: 560 }}>
      {overline ? (
        <Typography variant="overline" color="primary">
          {overline}
        </Typography>
      ) : null}
      <Typography variant="h2" component="h2">
        {title}
      </Typography>
      {description ? (
        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>
      ) : null}
    </Stack>
  );
}

type FinalCtaProps = {
  overline?: string;
  title: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function FinalCta({
  overline = "Next step",
  title,
  secondaryHref = "/services",
  secondaryLabel = "See services",
}: FinalCtaProps) {
  return (
    <Box component="section" sx={{ bgcolor: "#17392E", color: "#F7F4ED" }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 8, md: 10 } }}>
        <Stack spacing={3} sx={{ alignItems: { sm: "flex-start" } }}>
          <Box>
            <Typography variant="overline" sx={{ display: "block", mb: 1, color: "#F17969" }}>
              {overline}
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "#F7F4ED", maxWidth: 760 }}>
              {title}
            </Typography>
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <LinkButton
              href={siteContent.contact.projectStartHref}
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{ bgcolor: "#F17969", color: "#17392E", "&:hover": { bgcolor: "#F58B7E" } }}
            >
              Start a project
            </LinkButton>
            <LinkButton
              href={secondaryHref}
              variant="text"
              size="large"
              sx={{ color: "#F7F4ED", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}
            >
              {secondaryLabel}
            </LinkButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export function MarketingPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Box component="main" id="main">
        {children}
      </Box>
      <SiteFooter />
    </>
  );
}
