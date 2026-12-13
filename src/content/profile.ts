export const profile = {
  name: "Saurabh Dhingra",
  email: "saurabh20work@gmail.com",
  location: "Delhi NCR, India",
  links: {
    github: "https://github.com/saurabhdhingra",
    linkedin: "https://www.linkedin.com/in/saurabhdhingraa/",
    leetcode: "https://leetcode.com/u/saurabhdhingraa/",
  },
  // Phone number is deliberately left off the site (spam); it stays on the PDFs.
  resumes: {
    mobile: "/resume/saurabh-dhingra-mobile.pdf",
    engineering: "/resume/saurabh-dhingra-engineering.pdf",
  },
  mobile: {
    eyebrow: "Mobile application developer",
    lede: "I'm Saurabh, a mobile developer at Apna Mart shipping iOS and Android in production since 2024. I care about the parts users feel but rarely name: what happens on a weak network, on the lock screen, and in the second between tapping pay and seeing it go through.",
  },
  engineering: {
    // Tenure wording: "since 2024" rather than a number of years — TODO(Saurabh) confirm.
    eyebrow: "SDE 1 · Apna Mart · since 2024",
    lede: "I build the services behind products people use every day: Python and Go backends, event-driven jobs over RabbitMQ and Kafka, and retrieval pipelines on top of LLMs. I own work end to end, from scoping with users to production rollout.",
  },
} as const;
