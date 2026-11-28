import type {
  AnnouncementDTO,
  BlogDTO,
  EventDTO,
  GalleryImageDTO,
  SiteSettingsDTO,
} from "@/types";

export const DEFAULT_SITE_SETTINGS: SiteSettingsDTO = {
  contactEmail: "rsg.pakistan.connect@gmail.com",
  joinCommunityUrl: "https://whatsapp.com/channel/0029Vb1WrIUC1FuLa4WHdv2v",
  footerDescription:
    "ISCB Regional Student Group Pakistan is a student-led bioinformatics and computational biology community affiliated with the ISCB Student Council.",
  organizationTagline: "ISCB REGIONAL STUDENT GROUP | PAKISTAN",
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/rsg-pakistan/",
    instagram: "https://www.instagram.com/rsgpakistan?igsh=em5wOHg3c2hlZGpi",
    twitter: "https://twitter.com/rsg_pak",
    facebook: "https://www.Facebook.com/RSGpak",
    youtube: "",
    github: "",
  },
};

export const SAMPLE_ANNOUNCEMENTS: AnnouncementDTO[] = [
  {
    _id: "sample-ann-1",
    title: "Welcome to the iCB Regional Student Group Pakistan Prototype",
    content:
      "Explore our upcoming bioinformatics webinars, student workshops, and community articles. Connect with us to participate or collaborate.",
    isPublished: true,
    createdAt: "2026-11-20T09:00:00.000Z",
  },
];

export const SAMPLE_EVENTS: EventDTO[] = [
  {
    _id: "sample-evt-1",
    title: "Introduction to Computational Genomics & Sequence Alignment",
    slug: "intro-computational-genomics-sequence-alignment",
    description:
      "An interactive introductory session exploring how computational algorithms help biologists align DNA sequences, identify variants, and interpret genomic datasets. Designed for undergraduate and graduate students taking their first steps in bioinformatics.",
    coverImage: {
      url: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
      publicId: "",
    },
    category: "Webinar",
    date: "2026-12-18T14:00:00.000Z",
    location: "Online (Zoom Webinar)",
    isOnline: true,
    registrationUrl: "",
    galleryImages: [],
    status: "published",
    createdAt: "2026-11-15T10:00:00.000Z",
    updatedAt: "2026-11-15T10:00:00.000Z",
  },
  {
    _id: "sample-evt-2",
    title: "Hands-On Python & Biopython Workshop for Life Science Students",
    slug: "hands-on-python-biopython-workshop",
    description:
      "A practical guided workshop covering FASTA/FASTQ file parsing, sequence translation, and automated biological data analysis using Python and Biopython.",
    coverImage: {
      url: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80",
      publicId: "",
    },
    category: "Workshop",
    date: "2027-01-12T10:00:00.000Z",
    location: "Online & Regional Student Hubs",
    isOnline: true,
    registrationUrl: "",
    galleryImages: [],
    status: "published",
    createdAt: "2026-11-16T10:00:00.000Z",
    updatedAt: "2026-11-16T10:00:00.000Z",
  },
  {
    _id: "sample-evt-3",
    title: "Behind the Breakthroughs — Episode 1: What It Took to Read the Blueprint of Life",
    slug: "behind-the-breakthroughs-episode-1",
    description:
      "A deep, honest conversation about the journey behind scientific discovery and reading the blueprint of life—hosted by ISCB RSG Pakistan for students and emerging researchers.",
    coverImage: {
      url: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=80",
      publicId: "",
    },
    category: "Webinar",
    date: "2026-04-25T14:00:00.000Z",
    location: "Online / Hosted by ISCB RSG Pakistan",
    isOnline: true,
    registrationUrl: "",
    galleryImages: [],
    status: "published",
    createdAt: "2026-04-01T10:00:00.000Z",
    updatedAt: "2026-04-01T10:00:00.000Z",
  },
];

export const SAMPLE_BLOGS: BlogDTO[] = [
  {
    _id: "sample-blog-1",
    title: "Getting Started with Bioinformatics: A Roadmap for Students",
    slug: "getting-started-with-bioinformatics-student-roadmap",
    excerpt:
      "How students from biology, computer science, and related disciplines can build a strong foundation in computational biology.",
    content: `<h2>Bridging Biology and Computation</h2>
<p>Bioinformatics sits at the intersection of molecular biology, computer science, statistics, and data analysis. For students across Pakistan, entering this interdisciplinary field can feel overwhelming at first—but starting with clear fundamentals makes the journey rewarding.</p>
<h3>1. Strengthen Core Biological Concepts</h3>
<p>Understanding central dogma, gene expression, sequence structure, and experimental assays (such as RNA-seq or whole-genome sequencing) gives essential context to every computational pipeline you run.</p>
<h3>2. Learn a Scripting Language</h3>
<p>Python and R remain the most widely used languages in bioinformatics. Begin with file handling, data frames, and basic visualization before moving into specialized packages like Biopython or Bioconductor.</p>
<h3>3. Engage with a Scientific Community</h3>
<p>Learning alongside peers through webinars, journal discussions, and collaborative workshops accelerates growth and helps you discover research directions that genuinely excite you.</p>`,
    featuredImage: {
      url: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&q=80",
      publicId: "",
    },
    category: "Bioinformatics",
    author: "Editorial Team",
    status: "published",
    publishedAt: "2026-11-12T10:00:00.000Z",
    createdAt: "2026-11-12T10:00:00.000Z",
    updatedAt: "2026-11-12T10:00:00.000Z",
  },
  {
    _id: "sample-blog-2",
    title: "Understanding FASTQ and FASTA Formats in Sequence Analysis",
    slug: "understanding-fastq-and-fasta-formats",
    excerpt:
      "A clear, practical breakdown of the two foundational text formats used to store nucleotide sequences and sequencing quality scores.",
    content: `<h2>Why File Formats Matter in Genomics</h2>
<p>Every sequencing experiment produces raw reads that must be stored, inspected, and filtered before downstream alignment or assembly. Two formats appear in nearly every workflow: FASTA and FASTQ.</p>
<h3>FASTA: Sequences with Identifiers</h3>
<p>A FASTA file begins each record with a <code>&gt;</code> header line followed by one or more lines of nucleotide or amino acid characters. It is compact and ideal for reference genomes and protein databases.</p>
<h3>FASTQ: Adding Quality Scores</h3>
<p>FASTQ extends the sequence record to four lines per read: an identifier starting with <code>@</code>, the raw sequence, a separator <code>+</code>, and an ASCII-encoded Phred quality string indicating base-call confidence.</p>`,
    featuredImage: {
      url: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80",
      publicId: "",
    },
    category: "Tutorials",
    author: "Community Contributors",
    status: "published",
    publishedAt: "2026-11-04T10:00:00.000Z",
    createdAt: "2026-11-04T10:00:00.000Z",
    updatedAt: "2026-11-04T10:00:00.000Z",
  },
  {
    _id: "sample-blog-3",
    title: "Why Student-Led Scientific Communities Matter",
    slug: "why-student-led-scientific-communities-matter",
    excerpt:
      "Exploring how peer learning, open scientific discussions, and regional student groups create accessible pathways into research.",
    content: `<h2>Learning Beyond Lectures</h2>
<p>Classroom coursework introduces foundational theory, but scientific curiosity thrives when students have spaces to ask questions, share resources, and explore emerging tools together.</p>
<h3>Building Confidence Through Collaboration</h3>
<p>Whether attending an online seminar or participating in a coding workshop, student-led groups lower the barrier to entry for interdisciplinary fields like computational biology and genomics.</p>`,
    featuredImage: {
      url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      publicId: "",
    },
    category: "Community Stories",
    author: "iCB RSG Pakistan",
    status: "published",
    publishedAt: "2026-10-25T10:00:00.000Z",
    createdAt: "2026-10-25T10:00:00.000Z",
    updatedAt: "2026-10-25T10:00:00.000Z",
  },
];

export const SAMPLE_GALLERY: GalleryImageDTO[] = [
  {
    _id: "sample-gal-1",
    imageUrl:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
    cloudinaryPublicId: "sample-1",
    title: "Genomics Data Exploration Session",
    album: "Workshops",
    createdAt: "2026-11-10T10:00:00.000Z",
  },
  {
    _id: "sample-gal-2",
    imageUrl:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1000&q=80",
    cloudinaryPublicId: "sample-2",
    title: "Molecular Visualization & Lab Research",
    album: "Seminars",
    createdAt: "2026-11-08T10:00:00.000Z",
  },
  {
    _id: "sample-gal-3",
    imageUrl:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    cloudinaryPublicId: "sample-3",
    title: "Student Collaborative Study Circle",
    album: "Community Activities",
    createdAt: "2026-11-05T10:00:00.000Z",
  },
  {
    _id: "sample-gal-4",
    imageUrl:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80",
    cloudinaryPublicId: "sample-4",
    title: "Computational Biology Webinar Series",
    album: "Webinars",
    createdAt: "2026-11-01T10:00:00.000Z",
  },
  {
    _id: "sample-gal-5",
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    cloudinaryPublicId: "sample-5",
    title: "Interactive Bioinformatics Symposium",
    album: "Conferences",
    createdAt: "2026-10-22T10:00:00.000Z",
  },
  {
    _id: "sample-gal-6",
    imageUrl:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1000&q=80",
    cloudinaryPublicId: "sample-6",
    title: "Sequence Analysis Hands-on Lab",
    album: "Workshops",
    createdAt: "2026-10-15T10:00:00.000Z",
  },
];
