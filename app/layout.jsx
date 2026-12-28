import "./globals.css";

const siteUrl = "https://rahul-portfolio-new-pied.vercel.app";
const title = "Rahul Sharma — Backend Software Engineer";
const description =
  "Laravel/PHP backend engineer in Noida building AI products for India: PaperPilot and VoiceRx. APIs, queues, Redis, AWS, Docker, n8n + Zapier automation. Immediate joiner.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Rahul Sharma",
    "Laravel developer",
    "PHP backend engineer",
    "AI SaaS",
    "n8n",
    "Zapier",
    "Redis",
    "Noida",
  ],
  authors: [{ name: "Rahul Sharma", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Rahul Sharma — Portfolio",
    title,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Rahul Sharma — Backend Software Engineer, Laravel APIs that stay fast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')",
          }}
        />
        {children}
      </body>
    </html>
  );
}
