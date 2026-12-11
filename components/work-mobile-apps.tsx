"use client";

import { useId, useState } from "react";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { siteContent } from "@/data/site";
import styles from "./work-mobile-apps.module.css";

/**
 * Work page: published apps behind a disclosure. The panel eases open by
 * animating its grid row from 0fr to 1fr, so the height follows the content.
 */
export function WorkMobileApps() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const apps = siteContent.mobileApps;
  return (
    <div className={styles.apps} data-open={open || undefined}>
      <button
        type="button"
        className={styles.summary}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.title}>Mobile apps</span>
        <span className={styles.count}>
          {apps.length} {apps.length === 1 ? "app" : "apps"}
        </span>
        <ChevronDown aria-hidden="true" className={styles.chevron} />
      </button>
      <div id={id} className={styles.panel} inert={!open}>
        <div className={styles.panelInner}>
          <ul role="list" className={styles.list}>
            {apps.map((app) => (
              <li key={app.name} className={styles.item}>
                <div>
                  <h3 className={styles.name}>{app.name}</h3>
                  <p className={styles.note}>{app.note}</p>
                </div>
                <div className={styles.stores}>
                  {app.ios ? (
                    <a href={app.ios} target="_blank" rel="noopener noreferrer" className={styles.store}>
                      App Store
                      <span className="visually-hidden"> (opens in a new tab)</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <span className={styles.soon}>
                      iOS <em>Coming soon</em>
                    </span>
                  )}
                  {app.android ? (
                    <a href={app.android} target="_blank" rel="noopener noreferrer" className={styles.store}>
                      Google Play
                      <span className="visually-hidden"> (opens in a new tab)</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <span className={styles.soon}>
                      Android <em>Coming soon</em>
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
