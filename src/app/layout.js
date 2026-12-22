import "./globals.css";
import "./studio.css";
import Header from "@partials/Header";
import Footer from "@partials/Footer";
import SmoothScrolling from "@components/smooth-scroll/SmoothScrolling";

const siteUrl = "https://nusaquanta.tech";
const deploymentUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://nusaquanta-blue.vercel.app";

export const metadata = {
  metadataBase: new URL(deploymentUrl),
  title: {
    default: "Nusa Quanta | Technology & Engineering Partner",
    template: "%s | Nusa Quanta",
  },
  description:
    "Nusa Quanta builds custom software, trains AI models and prototypes connected hardware in Yogyakarta, Indonesia. Explore our projects and try the CCTV demo.",
  keywords: [
    "Nusa Quanta",
    "software engineering Indonesia",
    "AI Indonesia",
    "data engineering",
    "computer vision",
    "machine learning",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Nusa Quanta",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Structured data untuk Google (Organization)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PT Nusa Quanta Indonesia",
  url: siteUrl,
  email: "hello@nusaquanta.tech",
  description:
    "Nusa Quanta builds software and computer vision systems and prototypes connected devices in Yogyakarta, Indonesia.",
  knowsAbout: [
    "Artificial Intelligence",
    "Computer Vision",
    "Data Engineering",
    "Software Development",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem('nq-theme') === 'light') document.documentElement.dataset.studioTheme = 'light';
          } catch {}
        ` }} />
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Reddit+Sans:ital,wght@0,200..900;1,200..900&display=swap"
          as="style"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Reddit+Sans:ital,wght@0,200..900;1,200..900&display=swap"
        />
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black">
        <Header />
        <SmoothScrolling>{children}</SmoothScrolling>
        <Footer />
      </body>
    </html>
  );
}
