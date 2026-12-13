export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  /** Short qualifier shown under the title, e.g. "Apna Mart (in production)". */
  subtitle?: string;
  copy: string;
  tags: string[];
  /** Store / repo links. One link → the whole card becomes a link. */
  links?: ProjectLink[];
  /** Image path under /public. Absent → MediaSlot renders a placeholder. */
  image?: string;
  /** Placeholder label when image is absent. */
  imageLabel?: string;
  /** Engineering table year. '—' until filled (TODO). */
  year?: string;
  /** Rendered in the main grid when true (default). Alternates are false. */
  featured?: boolean;
};

export type Experience = {
  id: string;
  when: string;
  role: string;
  org: string;
  mobileCopy: string;
  engineeringCopy: string;
};

export type Education = {
  id: string;
  school: string;
  qualification: string;
  meta: string;
  /** Optional label, e.g. "Test scores". */
  kind?: string;
};

export type Domain = {
  id: string;
  number: string;
  title: string;
  copy: string;
  tags: string[];
};

export type Fact = {
  n: string;
  label: string;
};

export type Clip = {
  id: string;
  label: string;
  src: string;
  poster?: string;
};

export type Stat = {
  k: string;
  v: string;
};

export type Folio = {
  label: string;
  src?: string;
  ratio: string;
};

export type Digital = {
  label: string;
  src?: string;
};

export type ModelContent = {
  /** Italic serif tagline under the name. '—' placeholder until filled. */
  tagline?: string;
  stats: Stat[];
  folio: Folio[];
  digitals: Digital[];
  instagram?: string;
  bookingEmail?: string;
};
