import type { Metadata, Viewport } from "next";
import { PROJECTS, CONTACT, EDUCATION, SKILLS } from "./lib/data";
import "./globals.css";

const SITE_URL = "https://ashutoshjoshi1.github.io";
const DESCRIPTION =
  "Ashutosh Joshi is a software engineer with 5+ years across software development, machine learning, data engineering and full-stack development. He builds the ML and data systems behind NASA's Pandora network at SciGlob. Based in Columbia, MD.";
const SHORT_DESCRIPTION =
  "Software engineer: machine learning, data engineering and full-stack development. Python, SQL, C++, TypeScript; production ML and LLM systems for NASA's Pandora network.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ashutosh Joshi — Software Engineer | Machine Learning, Data & Full-Stack",
  description: DESCRIPTION,
  keywords: [
    "Ashutosh Joshi",
    "Software Engineer",
    "Machine Learning Engineer",
    "Data Engineer",
    "Full-Stack Engineer",
    "AI/ML Systems Engineer",
    "Data Scientist",
    "Python",
    "SQL",
    "C++",
    "TypeScript",
    "PyTorch",
    "RAG",
    "FastAPI",
    "React",
    "Next.js",
    "Kubernetes",
    "AWS",
    "NASA",
    "SciGlob",
    "Columbia MD",
  ],
  alternates: { canonical: "/" },
  category: "technology",
  authors: [{ name: "Ashutosh Joshi" }],
  creator: "Ashutosh Joshi",
  publisher: "Ashutosh Joshi",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Ashutosh Joshi — Software Engineer",
    description: SHORT_DESCRIPTION,
    url: SITE_URL,
    siteName: "Ashutosh Joshi",
    locale: "en_US",
    type: "website",
    images: [
      { url: "/images/og-aj.png", width: 1200, height: 630, alt: "Ashutosh Joshi — Software Engineer" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashutosh Joshi — Software Engineer",
    description: SHORT_DESCRIPTION,
    images: ["/images/og-aj.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  initialScale: 1,
  width: "device-width",
};

/* structured data: Person + WebSite + the project catalog, for rich results */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ashutosh Joshi",
      url: SITE_URL,
      email: `mailto:${CONTACT.email}`,
      jobTitle: "Software Engineer — AI/ML Systems",
      worksFor: {
        "@type": "Organization",
        name: "SciGlob Instruments & Services",
        description: "Scientific instrumentation supporting NASA's Pandora atmospheric network",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Columbia",
        addressRegion: "MD",
        addressCountry: "US",
      },
      sameAs: [CONTACT.github, CONTACT.linkedin],
      knowsAbout: SKILLS.map((group) => group.label),
      alumniOf: EDUCATION.map((degree) => ({ "@type": "CollegeOrUniversity", name: degree.school })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ashutosh Joshi",
      description: SHORT_DESCRIPTION,
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Selected Work",
      itemListElement: PROJECTS.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.name,
          description: project.description,
          ...(project.private ? {} : { codeRepository: project.link }),
          programmingLanguage: project.stack[0],
          author: { "@id": `${SITE_URL}/#person` },
          dateCreated: project.year,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </body>
    </html>
  );
}
