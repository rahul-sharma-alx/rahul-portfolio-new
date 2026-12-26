import "./globals.css";

export const metadata = {
  title: "Rahul Sharma — Backend Software Engineer",
  description:
    "Laravel/PHP backend engineer building AI products for India: PaperPilot and VoiceRx. APIs, queues, Redis, AWS, Docker.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
