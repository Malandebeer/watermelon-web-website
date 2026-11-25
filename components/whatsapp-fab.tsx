import { siteContent } from "@/data/site";
import styles from "./whatsapp-fab.module.css";

/**
 * Fixed frosted WhatsApp action, site-wide at bottom-right. It follows the
 * page content in the DOM so keyboard users reach the page's own actions first.
 */
export function WhatsAppFab() {
  return (
    <aside aria-label="Quick contact">
      <a
        className={styles.fab}
        href={siteContent.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${siteContent.contact.whatsappLabel} (opens in a new tab)`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74 1.78.77 2.26.67 2.66.63.41-.05 1.37-.56 1.56-1.1.19-.54.19-1 .13-1.1-.05-.11-.22-.17-.47-.29Z"
          />
        </svg>
      </a>
    </aside>
  );
}
