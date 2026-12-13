import type { Project } from "./types";

export const mobileProjects: Project[] = [
  {
    id: "live-order-tracking",
    title: "Live order tracking",
    subtitle: "Apna Mart (in production)",
    copy: "Orders that went quiet made customers cancel. I built real-time tracking on the lock screen with iOS Live Activities and Android Live Updates, driven by Firebase Cloud Messaging. Panic-driven cancellations fell 57%.",
    tags: ["Live Activities", "Android Live Updates", "FCM"],
    imageLabel: "App screenshot 1",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/apna-mart-wholesale-grocery/id6502952029",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.apnamart.apnaconsumer",
      },
    ],
    featured: true,
  },
  {
    id: "store-expansion-field-app",
    title: "Store-expansion field app",
    subtitle: "Apna Mart",
    copy: "Field teams capture new store sites from places with little signal. I built queued uploads that survive bad networks, geo-fenced capture and gyroscope-guided framing, plus the REST APIs behind them. I own the app end to end with the people who use it daily.",
    tags: ["Offline queue", "Geo-fencing", "REST APIs"],
    imageLabel: "App screenshot 2",
    featured: true,
  },
  {
    id: "bill-payments",
    title: "Bill Payments",
    subtitle: "Apna Mart consumer app",
    copy: "Launched bill payments on PayU, with forms rendered from the server so new billers ship without an app release, and state managed in Riverpod.",
    tags: ["PayU", "Server-driven UI", "Riverpod"],
    imageLabel: "App screenshot 3",
    featured: true,
  },
  {
    id: "trackrecord",
    title: "TrackRecord",
    subtitle: "Published on Play Store",
    copy: "A cross-platform workout tracker in Flutter with Firebase Authentication and a Node.js + MongoDB backend.",
    tags: ["Flutter", "Firebase Auth", "Node.js"],
    imageLabel: "App screenshot 4",
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.saurabh.trackrecordd",
      },
    ],
    featured: true,
  },

  // Alternates — in the file, not rendered (featured: false).
  {
    id: "derived-skus",
    title: "Derived SKUs",
    copy: "A client-side inventory service showing product variants: quantity, flavours, colours and combos derived on the device.",
    tags: ["Inventory", "Client-side"],
    featured: false,
  },
  {
    id: "typeboard",
    title: "Typeboard",
    copy: "A Next.js real-time editor with live cursors.",
    tags: ["Next.js", "Realtime"],
    links: [{ label: "GitHub", href: "https://github.com/saurabhdhingra/typeboard" }],
    featured: false,
  },
  {
    id: "studybuddy-mobile",
    title: "StudyBuddy",
    copy: "Chat with your own documents, from the phone.",
    tags: ["RAG", "Mobile"],
    featured: false,
  },
];

export const engineeringProjects: Project[] = [
  {
    id: "shopmania",
    title: "Shopmania: Go microservices",
    copy: "An e-commerce backend split into Go services that talk over gRPC, exposed through a single GraphQL gateway.",
    tags: ["Go", "gRPC", "GraphQL"],
    year: "—", // TODO(Saurabh)
    links: [{ label: "GitHub", href: "https://github.com/saurabhdhingra/go-microservices" }],
    featured: true,
  },
  {
    id: "studybuddy-rag",
    title: "StudyBuddy: RAG over documents",
    copy: "Chat with your own PDFs: documents are embedded into Pinecone, relevant chunks are retrieved and answered with the OpenAI API, with Stripe subscriptions on top.",
    tags: ["RAG", "Pinecone", "OpenAI"],
    year: "—", // TODO(Saurabh)
    links: [{ label: "GitHub", href: "https://github.com/saurabhdhingra/chatpdf" }],
    featured: true,
  },
  {
    id: "quill",
    title: "Quill: AI video subtitling",
    copy: "A full-stack app that transcribes audio with OpenAI Whisper and renders captions back onto the video with Remotion.",
    tags: ["Whisper", "Remotion", "TypeScript"],
    year: "—", // TODO(Saurabh)
    // link TODO(Saurabh) — none on the resume.
    featured: true,
  },
  {
    id: "genetic-algo-trading",
    title: "Genetic-algorithm trading strategy",
    copy: "A Python genetic algorithm that tunes Bollinger Band and RSI parameters, scoring each candidate through automated backtesting.",
    tags: ["Python", "Backtesting"],
    year: "—", // TODO(Saurabh)
    links: [
      { label: "GitHub", href: "https://github.com/saurabhdhingra/geneticAlgoTrading" },
    ],
    featured: true,
  },

  // Alternates — in the file, not rendered (featured: false).
  {
    id: "backyard-backup",
    title: "Backyard Backup",
    copy: "One-command Go CLI backups for PostgreSQL, MySQL, MongoDB and SQLite.",
    tags: ["Go", "CLI"],
    links: [{ label: "GitHub", href: "https://github.com/saurabhdhingra/backyardBackup" }],
    featured: false,
  },
  {
    id: "hostdost",
    title: "HostDost",
    copy: "Imports GitHub repos and hosts them on Cloudflare; Node.js + React.",
    tags: ["Node.js", "React", "Cloudflare"],
    links: [{ label: "GitHub", href: "https://github.com/saurabhdhingra/hostDost" }],
    featured: false,
  },
];
