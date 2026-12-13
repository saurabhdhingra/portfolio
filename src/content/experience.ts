import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    id: "apna-mart",
    when: "Jan 2026 — present",
    role: "SDE 1",
    org: "Apna Mart, Gurugram",
    mobileCopy:
      "Live order tracking (−57% panic cancellations), PayU Bill Payments, and owning the expansion field app end to end: offline uploads, geo-fenced and gyro-assisted capture.",
    engineeringCopy:
      "Python services for the store-expansion platform (PostgreSQL, Redis, RabbitMQ, S3), a three-level approval workflow and 32-step opening flow; I own the field app from scoping through release.",
  },
  {
    id: "zethic",
    when: "Feb 2025 — Jun 2025",
    role: "Software Developer",
    org: "Zethic Technologies, Bengaluru",
    mobileCopy:
      "Fastlane + GitHub Actions releases (60%+ faster deploys), a Stripe payout system, a real-time Agora iOS app, and Vimeo link caching that cut latency 54%.",
    engineeringCopy:
      "A Python backend running a custom matching algorithm for a real-time Agora app, Stripe payouts, video-link caching (−54% latency) and CI/CD that cut deploy time by more than 60%.",
  },
  {
    id: "easemydeal",
    when: "Jan 2024 — Nov 2024",
    role: "Software Engineer Intern",
    org: "EaseMyDeal, Noida",
    mobileCopy:
      "Re-architected payments across mobile and web with BLoC (−27% API calls), an RBI-compliant card flow, and voucher and stock-update screens live on Android and iOS.",
    engineeringCopy:
      "Worked with backend engineers on the payment re-architecture (−27% API calls), an RBI-compliant card flow, and a rule-based support bot that cut support calls 11%.",
  },
];
