/**
 * Footer artwork video files. Filenames carry a SHA-256 prefix so they can be
 * cached immutably; a replacement must use a new content hash.
 */
export const footerVideo = {
  /** Full-resolution encode for wider screens. */
  wide: "/art/footer-video.e6b535180f05.mp4",
  /** 768px encode for phones, where the artwork is shown much smaller. */
  narrow: "/art/footer-video-mobile.1dcac356a181.mp4",
  poster: "/art/footer-video-poster.jpg",
} as const;

/** Viewports at or below this width receive the lighter phone encode. */
export const FOOTER_VIDEO_NARROW_QUERY = "(max-width: 767px)";

export const footerVideoFiles = [footerVideo.wide, footerVideo.narrow] as const;
