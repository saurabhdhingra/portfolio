"use client";

import { useState } from "react";
import styles from "./ContactBlock.module.css";

/**
 * Ghost button that copies the email to the clipboard, for visitors whose
 * mailto: handler does nothing. Confirmation is announced via aria-live.
 */
export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — leave mailto as the path.
    }
  }

  return (
    <button type="button" className={styles.ghost} onClick={copy} aria-label="Copy email address">
      <span>{copied ? "Copied" : "Copy email"}</span>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </button>
  );
}
